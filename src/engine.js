function splitTop(s){const r=[];let d=0,b=0;for(let i=0;i<s.length;i++){const c=s[i];if('({[<'.includes(c))d++;else if(')}]>'.includes(c))d--;else if(c===','&&d===0){r.push(s.slice(b,i));b=i+1}}r.push(s.slice(b));return r}
function topColon(s){let d=0;for(let i=0;i<s.length;i++){const c=s[i];if('({[<'.includes(c))d++;else if(')}]>'.includes(c))d--;else if(c===':'&&d===0&&s[i+1]!==':'&&s[i-1]!==':')return i}return -1}
function skipBal(s,i){let d=0;for(;i<s.length;i++){const c=s[i];if('({[<'.includes(c))d++;else if(')}]>'.includes(c)){d--;if(d===0)return i+1}}return i}
function skipType(s,r){
  for(;;){
    while(s[r]===' '||s[r]==='\t')r++;
    if(s[r]==='('||s[r]==='{')r=skipBal(s,r);
    else if(s.startsWith('...',r)){r+=3;const m=s.slice(r).match(/^[A-Za-z_][\w.]*/);if(m)r+=m[0].length}
    else{const m=s.slice(r).match(/^[A-Za-z_][\w.]*/);if(!m)return r;r+=m[0].length;if(s[r]==='<')r=skipBal(s,r);else if(m[0]==='typeof'&&s[r]==='(')r=skipBal(s,r)}
    if(s[r]==='?')r++;
    const n=s.slice(r).match(/^[ \t]*[|&][ \t]*/);if(!n)return r;r+=n[0].length;
  }
}
function stripTypes(src){
  const lines=src.split('\n');
  for(let i=0;i<lines.length;i++){
    if(/^\s*(export\s+)?type\s+[A-Za-z_]\w*(\s*<[^>]*>)?\s*=/.test(lines[i])){
      let d=0,j=i;
      for(;j<lines.length;j++){for(const c of lines[j].replace(/--.*$/,'')){if('{(['.includes(c))d++;else if('})]'.includes(c))d--}if(d<=0)break}
      for(let k=i;k<=Math.min(j,lines.length-1);k++)lines[k]='';
      i=j;
    }
  }
  src=lines.join('\n');
  let out='',pos=0,m;const re=/\bfunction\b(\s*[A-Za-z_][\w.:]*)?\s*(<[^>()]*>)?\s*\(/g;
  while((m=re.exec(src))){
    const open=m.index+m[0].length-1,k=skipBal(src,open)-1;
    if(src[k]!==')')break;
    const clean=splitTop(src.slice(open+1,k)).map(p=>{const c=topColon(p);return c<0?p:p.slice(0,c)}).join(',');
    out+=src.slice(pos,m.index)+'function'+(m[1]||' ')+'('+clean+')';
    let r=k+1;const rm=src.slice(r).match(/^[ \t]*:(?!:)[ \t]*/);
    if(rm)r=skipType(src,r+rm[0].length);
    pos=r;re.lastIndex=r;
  }
  src=out+src.slice(pos);
  src=src.split('\n').map(l=>l.replace(/^(\s*local\s+)(?!function\b)([^=]*?)(\s*=|$)/,(mm,a,names,eq)=>topColon(names)<0?mm:a+splitTop(names).map(n=>{const c=topColon(n);return c<0?n:n.slice(0,c).trimEnd()}).join(',')+eq)).join('\n');
  return src.replace(/[ \t]*::[ \t]*(\{[^}\n]*\}|[A-Za-z_][\w.]*(<[^>\n]*>)?)\??/g,'');
}
function luau(src){
  src=stripTypes(src);
  src=src.replace(/`([^`\n]*)`/g,(m,body)=>{
    const parts=body.split(/\{([^}]*)\}/),o=[];
    parts.forEach((p,i)=>{
      if(i%2){o.push('tostring('+p+')')}
      else if(p){o.push('"'+p.replace(/\\/g,'\\\\').replace(/"/g,'\\"')+'"')}
    });
    return '('+(o.join(' .. ')||'""')+')';
  });
  return src.split('\n').map(l=>l
    .replace(/^(\s*for\s+[\w\s,]+?\s+in\s+)(.+?)(\s+do\b)/,'$1__iter($2)$3')
  ).map(compound).join('\n');
}
function compound(line){
  const re=/(^\s*|\b(?:do|then|else|repeat)\s+|;\s*)([A-Za-z_][\w.]*(?:\[[^\]]+\])?)\s*(\+|-|\*|\/\/|\/|%|\^|\.\.)=(?!=)\s*/g;
  let out='',pos=0,m;
  while((m=re.exec(line))){
    const start=m.index+m[0].length;
    const e=line.slice(start).match(/^(.*?)(?=\s+end\b|\s+else\b|\s+elseif\b|\s*;|\s*--|$)/)[1];
    if(!e)break;
    out+=line.slice(pos,m.index)+m[1]+`${m[2]} = ${m[2]} ${m[3]} (${e})`;
    pos=start+e.length;re.lastIndex=pos;
  }
  return out+line.slice(pos);
}
function splitModules(code){
  const segs=code.split(/^--!module[ \t]+([A-Za-z_]\w*)(?:[ \t]+([A-Za-z]+))?[ \t]*$/m),mods=[];
  for(let i=1;i<segs.length;i+=3)mods.push([segs[i],segs[i+2],segs[i+1]||'ReplicatedStorage']);
  return {main:segs[0],mods};
}
function Engine(F,prelude){
  const {lua,lauxlib,lualib}=F,S=F.to_luastring;
  let L=null,budget=0;
  const api={out:[],errs:0,onOut:null};
  const str=i=>lua.lua_type(L,i)===lua.LUA_TSTRING?lua.lua_tojsstring(L,i):'(erreur sans message)';
  function push(k,t,s){api.out.push({k,t,s});if(k==='e')api.errs++;if(api.onOut)api.onOut(k,t,s)}
  function exec(src,name){
    budget=0;const b=S(src);
    if(lauxlib.luaL_loadbuffer(L,b,b.length,S(name))!==lua.LUA_OK){const m=str(-1);lua.lua_settop(L,0);return m}
    if(lua.lua_pcall(L,0,0,0)!==lua.LUA_OK){const m=str(-1);lua.lua_settop(L,0);return m}
    return null;
  }
  api.exec=exec;
  api.reset=()=>{
    L=lauxlib.luaL_newstate();lualib.luaL_openlibs(L);
    api.out=[];api.errs=0;
    lua.lua_register(L,S('__jsout'),L=>{push(lua.lua_tojsstring(L,1),lua.lua_tonumber(L,2),lua.lua_type(L,3)===lua.LUA_TSTRING?lua.lua_tojsstring(L,3):'');return 0});
    lua.lua_register(L,S('__budget'),()=>{budget=0;return 0});
    lua.lua_sethook(L,L2=>{if(++budget>3000){budget=0;lauxlib.luaL_error(L2,S("Script arrêté : trop d'instructions sans pause (boucle infinie sans task.wait ?)"))}},lua.LUA_MASKCOUNT,1000);
    const e=exec(prelude,'=simulateur');if(e)throw new Error(e);
  };
  api.start=(code,limit)=>{
    const sp=splitModules(code);
    for(const [n,src,where] of sp.mods){
      lua.lua_settop(L,0);lua.lua_getglobal(L,S('__defModule'));lua.lua_pushstring(L,S(n));lua.lua_pushstring(L,S(luau(src)));lua.lua_pushstring(L,S(where));
      if(lua.lua_pcall(L,3,0,0)!==lua.LUA_OK){push('e',0,str(-1));lua.lua_settop(L,0)}
    }
    lua.lua_settop(L,0);lua.lua_getglobal(L,S('__start'));
    const b=S(luau(sp.main));
    if(lauxlib.luaL_loadbuffer(L,b,b.length,S('=Script'))!==lua.LUA_OK){const m=str(-1);lua.lua_settop(L,0);push('e',0,m);return false}
    lua.lua_pushnumber(L,limit==null?30:limit);
    budget=0;
    if(lua.lua_pcall(L,2,0,0)!==lua.LUA_OK){push('e',0,str(-1));lua.lua_settop(L,0);return false}
    return true;
  };
  api.get=n=>{lua.lua_getglobal(L,S(n));const t=lua.lua_type(L,-1);const v=t===lua.LUA_TSTRING?lua.lua_tojsstring(L,-1):t===lua.LUA_TBOOLEAN?lua.lua_toboolean(L,-1):t===lua.LUA_TNUMBER?lua.lua_tonumber(L,-1):null;lua.lua_pop(L,1);return v};
  api.dump=()=>{
    lua.lua_getglobal(L,S('__dump'));
    if(lua.lua_pcall(L,0,1,0)!==lua.LUA_OK){lua.lua_settop(L,0);return[]}
    const s=str(-1);lua.lua_settop(L,0);
    return s.split('\n').filter(Boolean).map(r=>{const [d,c,n,v,g,id]=r.split('\t');return{d:+d,c,n,v,g:g?g.split(','):null,id:+id}});
  };
  api.ready=()=>!!L;
  return api;
}
if(typeof module!=='undefined')module.exports={Engine,luau,stripTypes};
