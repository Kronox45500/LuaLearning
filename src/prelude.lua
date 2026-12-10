-- Simulateur Roblox minimal (Luau sur Lua 5.3)
local clock = 0
local threads = {}
__errs = 0
__stopped = false

local function schedule(co, t, ...)
  threads[#threads + 1] = { co = co, t = t, args = table.pack(...) }
end

local function resume(co, ...)
  __budget()
  local ok, res = coroutine.resume(co, ...)
  if not ok then
    __errs = __errs + 1
    __jsout("e", clock, tostring(res))
  elseif coroutine.status(co) == "suspended" then
    schedule(co, clock + (tonumber(res) or 0))
  end
end

function __runAll(limit)
  __stopped = false
  while #threads > 0 do
    local bi = 1
    for i = 2, #threads do if threads[i].t < threads[bi].t then bi = i end end
    local th = threads[bi]
    if th.t > limit then __stopped = true break end
    table.remove(threads, bi)
    clock = th.t
    resume(th.co, table.unpack(th.args, 1, th.args.n))
  end
  if clock < limit then clock = limit end
  __now = clock
end
function __clock() return clock end

task = {}
function task.wait(n)
  n = tonumber(n) or 0
  if n < 0.03 then n = 0.03 end
  if not coroutine.isyieldable() then error("task.wait ne peut pas être utilisé ici", 2) end
  local s = clock
  coroutine.yield(n)
  return clock - s
end
function task.spawn(f, ...)
  local co = type(f) == "thread" and f or coroutine.create(f)
  resume(co, ...)
  return co
end
function task.defer(f, ...) local co = coroutine.create(f) schedule(co, clock, ...) return co end
function task.delay(t, f, ...) local co = coroutine.create(f) schedule(co, clock + (tonumber(t) or 0), ...) return co end
function task.cancel(co) for i = #threads, 1, -1 do if threads[i].co == co then table.remove(threads, i) end end end
wait, spawn, delay = task.wait, task.spawn, task.delay
function time() return clock end
os.clock = function() return clock end
function tick() return os.time() + clock end

-- Affichage façon Luau (2.0 -> 2)
local _ts = tostring
function tostring(v)
  if math.type(v) == "float" and v == v and v ~= math.huge and v ~= -math.huge then
    return string.format("%.14g", v)
  end
  return _ts(v)
end
local function join(...)
  local n, t = select("#", ...), {}
  for i = 1, n do t[i] = tostring((select(i, ...))) end
  return table.concat(t, " ")
end
function print(...) __jsout("p", clock, join(...)) end
function warn(...) __jsout("w", clock, join(...)) end
local function info(s) __jsout("i", clock, s) end

-- Bibliothèque Luau
function math.clamp(x, a, b) return math.max(a, math.min(b, x)) end
function math.round(x) return math.floor(x + 0.5) end
function math.sign(x) return x > 0 and 1 or (x < 0 and -1 or 0) end
function table.find(t, v) for i, x in ipairs(t) do if x == v then return i end end return nil end
function table.clone(t) local r = {} for k, v in pairs(t) do r[k] = v end return setmetatable(r, getmetatable(t)) end
function table.freeze(t) return t end
function table.isfrozen() return false end
function table.clear(t) for k in pairs(t) do t[k] = nil end end
function string.split(s, sep)
  sep = sep or ","
  local r = {}
  if sep == "" then for c in s:gmatch(".") do r[#r + 1] = c end return r end
  local i = 1
  while true do
    local a, b = string.find(s, sep, i, true)
    if not a then r[#r + 1] = s:sub(i) break end
    r[#r + 1] = s:sub(i, a - 1)
    i = b + 1
  end
  return r
end
math.randomseed(os.time())

-- Vector3
local V3 = {}
V3.__index = function(v, k)
  if k == "Magnitude" then return math.sqrt(v.X ^ 2 + v.Y ^ 2 + v.Z ^ 2) end
  if k == "Unit" then
    local m = math.sqrt(v.X ^ 2 + v.Y ^ 2 + v.Z ^ 2)
    if m == 0 then return V3.new(0, 0, 0) end
    return V3.new(v.X / m, v.Y / m, v.Z / m)
  end
  return rawget(V3, k)
end
function V3.new(x, y, z) return setmetatable({ X = x or 0, Y = y or 0, Z = z or 0 }, V3) end
V3.__add = function(a, b) return V3.new(a.X + b.X, a.Y + b.Y, a.Z + b.Z) end
V3.__sub = function(a, b) return V3.new(a.X - b.X, a.Y - b.Y, a.Z - b.Z) end
V3.__unm = function(a) return V3.new(-a.X, -a.Y, -a.Z) end
V3.__mul = function(a, b)
  if type(a) == "number" then a, b = b, a end
  if type(b) == "number" then return V3.new(a.X * b, a.Y * b, a.Z * b) end
  return V3.new(a.X * b.X, a.Y * b.Y, a.Z * b.Z)
end
V3.__div = function(a, b)
  if type(b) == "number" then return V3.new(a.X / b, a.Y / b, a.Z / b) end
  return V3.new(a.X / b.X, a.Y / b.Y, a.Z / b.Z)
end
V3.__eq = function(a, b) return a.X == b.X and a.Y == b.Y and a.Z == b.Z end
V3.__tostring = function(v) return tostring(v.X) .. ", " .. tostring(v.Y) .. ", " .. tostring(v.Z) end
function V3.Lerp(a, b, t) return a + (b - a) * t end
function V3.Dot(a, b) return a.X * b.X + a.Y * b.Y + a.Z * b.Z end
Vector3 = { new = V3.new, zero = V3.new(0, 0, 0), one = V3.new(1, 1, 1),
  xAxis = V3.new(1, 0, 0), yAxis = V3.new(0, 1, 0), zAxis = V3.new(0, 0, 1) }

-- Color3
local C3 = {}
C3.__index = C3
local function c3(r, g, b) return setmetatable({ R = r or 0, G = g or 0, B = b or 0 }, C3) end
C3.__eq = function(a, b) return a.R == b.R and a.G == b.G and a.B == b.B end
C3.__tostring = function(c) return tostring(c.R) .. ", " .. tostring(c.G) .. ", " .. tostring(c.B) end
function C3.Lerp(a, b, t) return c3(a.R + (b.R - a.R) * t, a.G + (b.G - a.G) * t, a.B + (b.B - a.B) * t) end
Color3 = {
  new = c3,
  fromRGB = function(r, g, b) return c3((r or 0) / 255, (g or 0) / 255, (b or 0) / 255) end,
  fromHSV = function(h, s, v)
    local i = math.floor(h * 6)
    local f = h * 6 - i
    local p, q, t = v * (1 - s), v * (1 - f * s), v * (1 - (1 - f) * s)
    local m = ({ { v, t, p }, { q, v, p }, { p, v, t }, { p, q, v }, { t, p, v }, { v, p, q } })[i % 6 + 1]
    return c3(m[1], m[2], m[3])
  end,
}

-- BrickColor
local BCMT = { __tostring = function(b) return b.Name end }
local BCN = { ["Bright red"] = { 196, 40, 28 }, ["Bright blue"] = { 13, 105, 172 }, ["Bright green"] = { 75, 151, 75 },
  ["Bright yellow"] = { 245, 205, 48 }, ["Bright orange"] = { 218, 133, 65 }, ["Lime green"] = { 0, 255, 0 },
  ["Really red"] = { 255, 0, 0 }, ["Really black"] = { 17, 17, 17 }, ["White"] = { 242, 243, 243 },
  ["Medium stone grey"] = { 163, 162, 165 }, ["Hot pink"] = { 255, 0, 191 }, ["Cyan"] = { 4, 175, 236 },
  ["Gold"] = { 239, 184, 56 }, ["Neon orange"] = { 213, 115, 61 } }
local function bc(name)
  if not BCN[name] then name = "Medium stone grey" end
  local c = BCN[name]
  return setmetatable({ Name = name, Color = Color3.fromRGB(c[1], c[2], c[3]) }, BCMT)
end
BrickColor = { new = bc, random = function()
  local ks = {} for k in pairs(BCN) do ks[#ks + 1] = k end
  table.sort(ks)
  return bc(ks[math.random(#ks)])
end }

-- Enum
local EIMT = { __tostring = function(e) return "Enum." .. e.EnumType .. "." .. e.Name end }
Enum = setmetatable({}, { __index = function(s, k)
  local t = setmetatable({}, { __index = function(s2, n)
    local it = setmetatable({ EnumType = k, Name = n, Value = 0 }, EIMT)
    rawset(s2, n, it) return it
  end })
  rawset(s, k, t) return t
end })

-- Random
local RMT = {}
RMT.__index = RMT
local function rnext(r)
  local x = r._s
  x = x ~ ((x << 13) & 0xffffffff)
  x = x ~ (x >> 17)
  x = x ~ ((x << 5) & 0xffffffff)
  r._s = x
  return x / 4294967296
end
function RMT:NextNumber(a, b) a, b = a or 0, b or 1 return a + (b - a) * rnext(self) end
function RMT:NextInteger(a, b) return a + math.floor(rnext(self) * (b - a + 1)) end
Random = { new = function(seed)
  local s = math.floor(tonumber(seed) or (os.time() * 7919)) % 4294967291 + 1
  local r = setmetatable({ _s = s }, RMT)
  for _ = 1, 4 do rnext(r) end
  return r
end }

-- CFrame (translations seulement : les rotations ne sont pas simulées)
local CF = {}
CF.__index = function(c, k)
  if k == "Position" or k == "p" then return V3.new(c.X, c.Y, c.Z) end
  return rawget(CF, k)
end
local function cf(x, y, z) return setmetatable({ X = x or 0, Y = y or 0, Z = z or 0 }, CF) end
CF.__add = function(a, b) return cf(a.X + b.X, a.Y + b.Y, a.Z + b.Z) end
CF.__sub = function(a, b) return cf(a.X - b.X, a.Y - b.Y, a.Z - b.Z) end
CF.__mul = function(a, b)
  if getmetatable(b) == V3 then return V3.new(a.X + b.X, a.Y + b.Y, a.Z + b.Z) end
  return cf(a.X + b.X, a.Y + b.Y, a.Z + b.Z)
end
CF.__eq = function(a, b) return a.X == b.X and a.Y == b.Y and a.Z == b.Z end
CF.__tostring = function(c) return tostring(c.X) .. ", " .. tostring(c.Y) .. ", " .. tostring(c.Z) .. " (rotation non simulée)" end
CFrame = {
  new = function(x, y, z) if getmetatable(x) == V3 then return cf(x.X, x.Y, x.Z) end return cf(x, y, z) end,
  Angles = function() return cf(0, 0, 0) end,
  fromEulerAnglesXYZ = function() return cf(0, 0, 0) end,
  identity = cf(0, 0, 0),
}

-- Signaux (événements)
local SG = {}
SG.__index = SG
local function signal() return setmetatable({ _f = {} }, SG) end
function SG:Connect(f)
  if type(f) ~= "function" then error("Connect attend une fonction", 2) end
  local s, c = self, { Connected = true, f = f }
  function c:Disconnect()
    c.Connected = false
    for i, x in ipairs(s._f) do if x == c then table.remove(s._f, i) break end end
  end
  s._f[#s._f + 1] = c
  return c
end
function SG:Once(f) local c c = self:Connect(function(...) c:Disconnect() f(...) end) return c end
function SG:Fire(...)
  local l = { table.unpack(self._f) }
  for _, c in ipairs(l) do if c.Connected then task.spawn(c.f, ...) end end
end
function SG:Wait()
  local res
  local c = self:Connect(function(...) res = table.pack(...) end)
  while not res do task.wait(0.05) end
  c:Disconnect()
  return table.unpack(res, 1, res.n)
end

-- typeof
local D = setmetatable({}, { __mode = "k" })
function typeof(v)
  if type(v) == "table" then
    if D[v] then return "Instance" end
    local mt = getmetatable(v)
    if mt == V3 then return "Vector3" elseif mt == C3 then return "Color3"
    elseif mt == EIMT then return "EnumItem" elseif mt == BCMT then return "BrickColor"
    elseif mt == SG then return "RBXScriptSignal" elseif mt == CF then return "CFrame"
    elseif mt == RMT then return "Random" end
  end
  return type(v)
end

-- Instances
local PARTS = { Part = true, SpawnLocation = true, WedgePart = true }
local VALUES = { IntValue = true, NumberValue = true, StringValue = true, BoolValue = true, ObjectValue = true }
local function partDef()
  return { Size = V3.new(4, 1, 2), Position = V3.new(0, 0.5, 0), Color = Color3.fromRGB(163, 162, 165),
    Anchored = false, CanCollide = true, CanTouch = true, Transparency = 0, Reflectance = 0,
    Material = Enum.Material.Plastic }
end
local DEF = {
  Part = partDef, SpawnLocation = partDef, WedgePart = partDef,
  IntValue = function() return { Value = 0 } end, NumberValue = function() return { Value = 0 } end,
  StringValue = function() return { Value = "" } end, BoolValue = function() return { Value = false } end,
  Humanoid = function() return { Health = 100, MaxHealth = 100, WalkSpeed = 16, JumpPower = 50 } end,
  Lighting = function() return { ClockTime = 14, Brightness = 2 } end,
  Workspace = function() return { Gravity = 196.2 } end,
  PointLight = function() return { Brightness = 1, Range = 8, Color = c3(1, 1, 1) } end,
  Player = function() return { UserId = 0, DisplayName = "" } end,
}
local STRICT = { Part = true, SpawnLocation = true, WedgePart = true, IntValue = true, NumberValue = true,
  StringValue = true, BoolValue = true, Humanoid = true }
local NILABLE = { Character = true, PrimaryPart = true, Value = true, LocalPlayer = true }
local EVENTS = {
  Part = { "Touched", "TouchEnded" }, SpawnLocation = { "Touched", "TouchEnded" }, WedgePart = { "Touched", "TouchEnded" },
  Humanoid = { "Died", "HealthChanged" }, RemoteEvent = { "OnServerEvent", "OnClientEvent" },
  BindableEvent = { "Event" }, Players = { "PlayerAdded", "PlayerRemoving" }, Player = { "CharacterAdded" },
  RunService = { "Heartbeat" }, ClickDetector = { "MouseClick" },
}
local CREATABLE = { Part = 1, SpawnLocation = 1, WedgePart = 1, Model = 1, Folder = 1, IntValue = 1, NumberValue = 1,
  StringValue = 1, BoolValue = 1, ObjectValue = 1, Humanoid = 1, RemoteEvent = 1, RemoteFunction = 1,
  BindableEvent = 1, PointLight = 1, Sound = 1, ClickDetector = 1, Script = 1, LocalScript = 1, ModuleScript = 1,
  Attachment = 1, Fire = 1, Sparkles = 1, ParticleEmitter = 1, Highlight = 1 }

local M = {}
local IMT = {}

local function newInstance(class)
  local d = { ClassName = class, Name = class, _children = {}, _ev = {}, _ps = {} }
  if DEF[class] then for k, v in pairs(DEF[class]()) do d[k] = v end end
  for _, e in ipairs({ "Changed", "ChildAdded", "ChildRemoved" }) do d._ev[e] = signal() end
  for _, e in ipairs(EVENTS[class] or {}) do d._ev[e] = signal() end
  local o = setmetatable({}, IMT)
  D[o] = d
  return o
end

local function setParent(o, p)
  local d = D[o]
  if d._destroyed then error("La propriété Parent de " .. d.Name .. " est verrouillée (objet détruit)", 3) end
  if p ~= nil and not D[p] then error("Parent doit être une Instance (reçu " .. typeof(p) .. ")", 3) end
  if p == o then error("Un objet ne peut pas être son propre parent", 3) end
  local old = d._parent
  if old == p then return end
  if old then
    local ch = D[old]._children
    for i, c in ipairs(ch) do if c == o then table.remove(ch, i) break end end
  end
  d._parent = p
  if p then table.insert(D[p]._children, o) end
  if old then D[old]._ev.ChildRemoved:Fire(o) end
  if p then D[p]._ev.ChildAdded:Fire(o) end
end

function M.GetFullName(self)
  local parts, o = {}, self
  while o and o ~= game do table.insert(parts, 1, D[o].Name) o = D[o]._parent end
  return table.concat(parts, ".")
end
function M.FindFirstChild(self, name, rec)
  for _, c in ipairs(D[self]._children) do if D[c].Name == name then return c end end
  if rec then for _, c in ipairs(D[self]._children) do local r = M.FindFirstChild(c, name, true) if r then return r end end end
  return nil
end
function M.FindFirstChildOfClass(self, cls)
  for _, c in ipairs(D[self]._children) do if D[c].ClassName == cls then return c end end
  return nil
end
function M.FindFirstChildWhichIsA(self, cls)
  for _, c in ipairs(D[self]._children) do if M.IsA(c, cls) then return c end end
  return nil
end
function M.FindFirstAncestor(self, name)
  local o = D[self]._parent
  while o do if D[o].Name == name then return o end o = D[o]._parent end
  return nil
end
function M.WaitForChild(self, name, timeout)
  local c = M.FindFirstChild(self, name)
  if c or not coroutine.isyieldable() then return c end
  local s, warned = clock, false
  while true do
    task.wait(0.1)
    c = M.FindFirstChild(self, name)
    if c then return c end
    if timeout and clock - s >= timeout then return nil end
    if not warned and clock - s > 5 then
      warned = true
      warn("Attente infinie possible sur " .. M.GetFullName(self) .. ':WaitForChild("' .. tostring(name) .. '")')
    end
  end
end
function M.GetChildren(self) return { table.unpack(D[self]._children) } end
function M.GetDescendants(self)
  local r = {}
  local function w(o) for _, c in ipairs(D[o]._children) do r[#r + 1] = c w(c) end end
  w(self)
  return r
end
function M.IsA(self, cls)
  local c = D[self].ClassName
  if cls == c or cls == "Instance" then return true end
  if cls == "BasePart" then return PARTS[c] == true end
  if cls == "Part" then return c == "SpawnLocation" end
  if cls == "ValueBase" then return VALUES[c] == true end
  if cls == "PVInstance" then return PARTS[c] == true or c == "Model" end
  return false
end
function M.IsDescendantOf(self, anc)
  local o = D[self]._parent
  while o do if o == anc then return true end o = D[o]._parent end
  return false
end
function M.Destroy(self)
  local d = D[self]
  if d._destroyed then return end
  for _, c in ipairs({ table.unpack(d._children) }) do M.Destroy(c) end
  if d._parent then setParent(self, nil) end
  d._destroyed = true
  for _, e in pairs(d._ev) do for _, c in ipairs(e._f) do c.Connected = false end e._f = {} end
end
function M.ClearAllChildren(self) for _, c in ipairs(M.GetChildren(self)) do M.Destroy(c) end end
function M.Clone(self)
  local d = D[self]
  local n = newInstance(d.ClassName)
  local nd = D[n]
  for k, v in pairs(d) do if k:sub(1, 1) ~= "_" then nd[k] = v end end
  if d._attr then nd._attr = {} for k, v in pairs(d._attr) do nd._attr[k] = v end end
  for _, c in ipairs(d._children) do setParent(M.Clone(c), n) end
  return n
end
function M.GetPropertyChangedSignal(self, prop)
  local d = D[self]
  d._ps[prop] = d._ps[prop] or signal()
  return d._ps[prop]
end
function M.GetService(self, name)
  local s = M.FindFirstChild(game, name)
  if not s then error("Service inconnu : " .. tostring(name), 2) end
  return s
end
function M.GetPlayers(self)
  local r = {}
  for _, c in ipairs(D[self]._children) do if D[c].ClassName == "Player" then r[#r + 1] = c end end
  return r
end
function M.GetPlayerFromCharacter(self, ch)
  if ch == nil then return nil end
  for _, p in ipairs(M.GetPlayers(game.Players)) do if D[p].Character == ch then return p end end
  return nil
end
function M.SetAttribute(self, k, v)
  local d = D[self]
  d._attr = d._attr or {}
  d._attr[k] = v
  if d._as and d._as[k] then d._as[k]:Fire() end
end
function M.GetAttribute(self, k) local a = D[self]._attr return a and a[k] end
function M.GetAttributes(self) local r = {} for k, v in pairs(D[self]._attr or {}) do r[k] = v end return r end
function M.GetAttributeChangedSignal(self, k)
  local d = D[self]
  d._as = d._as or {}
  d._as[k] = d._as[k] or signal()
  return d._as[k]
end
local function pivotPart(o)
  local d = D[o]
  if PARTS[d.ClassName] then return o end
  return d.PrimaryPart or M.FindFirstChild(o, "HumanoidRootPart") or M.FindFirstChildWhichIsA(o, "BasePart")
end
function M.GetPivot(self)
  local p = pivotPart(self)
  if not p then return CFrame.new(0, 0, 0) end
  return CFrame.new(D[p].Position)
end
function M.PivotTo(self, c)
  local ref = pivotPart(self)
  if not ref then return end
  local off = c.Position - D[ref].Position
  local list = PARTS[D[self].ClassName] and { self } or M.GetDescendants(self)
  if PARTS[D[self].ClassName] then for _, x in ipairs(M.GetDescendants(self)) do list[#list + 1] = x end end
  for _, o in ipairs(list) do
    local d = D[o]
    if PARTS[d.ClassName] then d.Position = d.Position + off d._ev.Changed:Fire("Position") end
  end
end
function M.LoadCharacter(self)
  if D[self].ClassName ~= "Player" then error("LoadCharacter n'existe que sur un Player", 2) end
  __spawnChar(self)
end
function M.BindToClose(self, f)
  if D[self].ClassName ~= "DataModel" then error("BindToClose n'existe que sur game", 2) end
  __fermeture = __fermeture or {}
  table.insert(__fermeture, f)
end
function M.TakeDamage(self, n) self.Health = self.Health - n end
function M.FireServer(self, ...)
  local p = M.GetPlayers(game.Players)[1]
  if not p then warn("FireServer : aucun joueur connecté") return end
  D[self]._ev.OnServerEvent:Fire(p, ...)
end
function M.FireClient(self, p, ...) D[self]._ev.OnClientEvent:Fire(...) end
function M.FireAllClients(self, ...) D[self]._ev.OnClientEvent:Fire(...) end
function M.Fire(self, ...) if D[self]._ev.Event then D[self]._ev.Event:Fire(...) end end

-- DataStore simulé
local DSM = {}
DSM.__index = DSM
DSM.__tostring = function(s) return s.Name end
__dsData = {}
__dsPanne = 0
local function dsCall(what)
  if coroutine.isyieldable() then task.wait(0.1) end
  if __dsPanne > 0 then
    __dsPanne = __dsPanne - 1
    error("502 : " .. what .. " a échoué (panne simulée du service de données)", 3)
  end
end
local function dsCopy(v)
  if type(v) == "function" or (type(v) == "table" and (D[v] or getmetatable(v))) then
    error("Impossible de sauvegarder une valeur de type " .. typeof(v), 0)
  end
  if type(v) ~= "table" then return v end
  local r = {}
  for k, x in pairs(v) do r[k] = dsCopy(x) end
  return r
end
function DSM:GetAsync(k) dsCall("GetAsync") return dsCopy(__dsData[self.Name][tostring(k)]) end
function DSM:SetAsync(k, v) dsCall("SetAsync") __dsData[self.Name][tostring(k)] = dsCopy(v) end
function DSM:UpdateAsync(k, f)
  dsCall("UpdateAsync")
  local key = tostring(k)
  local nv = f(dsCopy(__dsData[self.Name][key]))
  if nv ~= nil then __dsData[self.Name][key] = dsCopy(nv) end
  return nv
end
function DSM:IncrementAsync(k, n)
  dsCall("IncrementAsync")
  local key = tostring(k)
  local v = (__dsData[self.Name][key] or 0) + (n or 1)
  __dsData[self.Name][key] = v
  return v
end
function DSM:RemoveAsync(k)
  dsCall("RemoveAsync")
  local key = tostring(k)
  local v = __dsData[self.Name][key]
  __dsData[self.Name][key] = nil
  return v
end
function M.GetDataStore(self, name)
  if D[self].ClassName ~= "DataStoreService" then error("GetDataStore n'existe que sur DataStoreService", 2) end
  name = tostring(name)
  __dsData[name] = __dsData[name] or {}
  return setmetatable({ Name = name }, DSM)
end

-- ModuleScripts
local _require = require
function require(m)
  local d = D[m]
  if not d or d.ClassName ~= "ModuleScript" then error("require attend un ModuleScript (reçu " .. typeof(m) .. ")", 2) end
  if d._loaded then return d._val end
  if d._loading then error("require circulaire sur " .. d.Name, 2) end
  if not d._src then error("Le ModuleScript " .. d.Name .. " est vide", 2) end
  d._loading = true
  local f, err = load(d._src, "=" .. d.Name, "t")
  if not f then d._loading = false error(err, 0) end
  local v = f()
  d._loading = false
  if v == nil then error("Le ModuleScript " .. d.Name .. " doit renvoyer une valeur (return ...)", 2) end
  d._loaded, d._val = true, v
  return v
end

-- Itération généralisée Luau : for k, v in t do
function __iter(a, ...)
  if type(a) == "function" then return a, ... end
  if type(a) == "table" then
    local mt = getmetatable(a)
    if mt and mt.__iter then return mt.__iter(a) end
    if mt and mt.__call then return a, ... end
    return next, a, nil
  end
  error("impossible de parcourir une valeur de type " .. typeof(a), 2)
end

IMT.__index = function(o, k)
  local d = D[o]
  if k == "Parent" then return d._parent end
  if k == "CFrame" and PARTS[d.ClassName] then return CFrame.new(d.Position) end
  local e = d._ev[k]
  if e then return e end
  if M[k] then return M[k] end
  if type(k) == "string" and k:sub(1, 1) ~= "_" then
    local v = d[k]
    if v ~= nil then return v end
  end
  for _, c in ipairs(d._children) do if D[c].Name == k then return c end end
  if NILABLE[k] then return nil end
  error(tostring(k) .. " n'est pas un membre valide de " .. d.ClassName .. ' "' .. M.GetFullName(o) .. '"', 2)
end

IMT.__newindex = function(o, k, v)
  local d = D[o]
  if k == "Parent" then return setParent(o, v) end
  if d._ev[k] or M[k] or k == "ClassName" then error("Impossible de modifier " .. tostring(k), 2) end
  if k == "BrickColor" and PARTS[d.ClassName] then
    if typeof(v) ~= "BrickColor" then error("BrickColor attend BrickColor.new(...)", 2) end
    d.BrickColor = v
    k, v = "Color", v.Color
  end
  if k == "CFrame" and PARTS[d.ClassName] then
    if typeof(v) ~= "CFrame" then error("Valeur invalide pour CFrame : CFrame attendu, reçu " .. typeof(v), 2) end
    k, v = "Position", v.Position
  end
  if k == "Material" and type(v) == "string" then v = Enum.Material[v] end
  if k == "Name" then v = tostring(v) end
  if STRICT[d.ClassName] and k ~= "Name" then
    local cur = d[k]
    if cur == nil then error(tostring(k) .. " n'est pas une propriété valide de " .. d.ClassName, 2) end
    if typeof(cur) ~= typeof(v) then
      error("Valeur invalide pour " .. k .. " : " .. typeof(cur) .. " attendu, reçu " .. typeof(v), 2)
    end
  end
  if d.ClassName == "IntValue" and k == "Value" then v = math.floor(v + 0.5) end
  if d.ClassName == "Humanoid" and k == "Health" then v = math.max(0, math.min(v, d.MaxHealth)) end
  d[k] = v
  if VALUES[d.ClassName] and k == "Value" then d._ev.Changed:Fire(v) else d._ev.Changed:Fire(k) end
  if d._ps[k] then d._ps[k]:Fire() end
  if d.ClassName == "Humanoid" and k == "Health" then
    d._ev.HealthChanged:Fire(v)
    if v <= 0 and not d._dead then
      d._dead = true
      if d._parent then info(D[d._parent].Name .. " est mort") end
      d._ev.Died:Fire()
    end
  end
end
IMT.__tostring = function(o) return D[o].Name end

Instance = { new = function(cls, parent)
  if not CREATABLE[cls] then error("Instance.new : classe inconnue « " .. tostring(cls) .. " »", 2) end
  local o = newInstance(cls)
  if parent ~= nil then o.Parent = parent end
  return o
end }

game = newInstance("DataModel")
D[game].Name = "Game"
for _, n in ipairs({ "Workspace", "Players", "Lighting", "ReplicatedStorage", "ServerScriptService", "ServerStorage",
  "StarterGui", "RunService", "SoundService", "DataStoreService" }) do
  setParent(newInstance(n), game)
end
workspace = M.FindFirstChild(game, "Workspace")
Workspace = workspace
do
  local b = newInstance("Part")
  local d = D[b]
  d.Name, d.Size, d.Position, d.Anchored = "Baseplate", V3.new(48, 1, 48), V3.new(0, -0.5, 0), true
  d.Color = Color3.fromRGB(99, 103, 110)
  setParent(b, workspace)
  script = newInstance("Script")
  setParent(script, M.FindFirstChild(game, "ServerScriptService"))
end

local nbJoueurs = 0
function __spawnChar(p)
  local d = D[p]
  if d.Character then M.Destroy(d.Character) end
  local ch = newInstance("Model")
  D[ch].Name = d.Name
  local x = d._x
  local function bp(nm, s, pos, col)
    local b = newInstance("Part")
    local bd = D[b]
    bd.Name, bd.Size, bd.Position, bd.Color = nm, s, pos, col
    setParent(b, ch)
  end
  bp("LeftFoot", V3.new(1, 2, 1), V3.new(x - 0.5, 1, 8), Color3.fromRGB(52, 142, 64))
  bp("RightFoot", V3.new(1, 2, 1), V3.new(x + 0.5, 1, 8), Color3.fromRGB(52, 142, 64))
  bp("HumanoidRootPart", V3.new(2, 2, 1), V3.new(x, 3, 8), Color3.fromRGB(13, 105, 172))
  bp("Head", V3.new(1.2, 1.2, 1.2), V3.new(x, 4.6, 8), Color3.fromRGB(245, 205, 48))
  local h = newInstance("Humanoid")
  setParent(h, ch)
  D[ch].PrimaryPart = M.FindFirstChild(ch, "HumanoidRootPart")
  d.Character = ch
  setParent(ch, workspace)
  D[h]._ev.Died:Connect(function()
    task.wait(5)
    if d._parent and d.Character == ch then
      info(d.Name .. " réapparaît")
      __spawnChar(p)
    end
  end)
  d._ev.CharacterAdded:Fire(ch)
  return ch
end
function __ajouterJoueur(name)
  nbJoueurs = nbJoueurs + 1
  local Players = game.Players
  local p = newInstance("Player")
  local d = D[p]
  d.Name, d.DisplayName, d.UserId = name, name, 1000 + nbJoueurs
  d._x = 4 + nbJoueurs * 5
  setParent(p, Players)
  info(name .. " a rejoint la partie")
  D[Players]._ev.PlayerAdded:Fire(p)
  __spawnChar(p)
  return p
end

function __pied()
  local p = M.GetPlayers(game.Players)[1]
  local ch = p and D[p].Character
  return ch and M.FindFirstChild(ch, "LeftFoot")
end
function __toucher(part, hit)
  hit = hit or __pied()
  local d = D[part]
  if d and d._ev.Touched and not d._destroyed then d._ev.Touched:Fire(hit) end
  __runAll(clock + 2)
end
function __toucherTout()
  local pied = __pied()
  if not pied then warn("Aucun joueur dans la partie") return end
  local ch, n = D[pied]._parent, 0
  for _, o in ipairs(M.GetDescendants(workspace)) do
    local d = D[o]
    if PARTS[d.ClassName] and not d._destroyed and #d._ev.Touched._f > 0 and not M.IsDescendantOf(o, ch) then
      n = n + 1
      info(D[ch].Name .. " touche « " .. d.Name .. " »")
      d._ev.Touched:Fire(pied)
    end
  end
  if n == 0 then info("Aucune pièce n'écoute l'événement Touched") end
  __runAll(clock + 3)
end
function __defModule(name, src, where)
  local m = newInstance("ModuleScript")
  D[m].Name, D[m]._src = name, src
  local parent = M.FindFirstChild(game, where or "ReplicatedStorage")
  if not parent then
    warn("--!module " .. name .. " : service inconnu « " .. tostring(where) .. " », rangé dans ReplicatedStorage")
    parent = M.FindFirstChild(game, "ReplicatedStorage")
  end
  setParent(m, parent)
end
function __quitter(p)
  local d = D[p]
  if not d or d._parent == nil then return end
  info(d.Name .. " a quitté la partie")
  D[game.Players]._ev.PlayerRemoving:Fire(p)
  if d.Character then M.Destroy(d.Character) d.Character = nil end
  setParent(p, nil)
  __runAll(clock + 10)
end
function verifier(c, msg) if not c then error(msg, 0) end end

function __start(f)
  resume(coroutine.create(f))
  schedule(coroutine.create(function() __ajouterJoueur("Joueur1") end), 1)
  __runAll(30)
end

function __dump()
  local out = {}
  local function walk(o, depth, inWs)
    local d = D[o]
    local val, geo = "", ""
    if VALUES[d.ClassName] then val = tostring(d.Value) end
    if d.ClassName == "Humanoid" then val = tostring(d.Health) .. " PV" end
    if PARTS[d.ClassName] and inWs then
      local p, s, c = d.Position, d.Size, d.Color
      geo = table.concat({ p.X, p.Y, p.Z, s.X, s.Y, s.Z, c.R, c.G, c.B, d.Transparency, d.Material.Name }, ",")
    end
    out[#out + 1] = table.concat({ depth, d.ClassName, (d.Name:gsub("[\t\n]", " ")), val, geo }, "\t")
    for _, c in ipairs(d._children) do walk(c, depth + 1, inWs or o == workspace) end
  end
  for _, s in ipairs(D[game]._children) do
    if s == workspace or D[s].Name == "Players" or #D[s]._children > 0 then walk(s, 0, s == workspace) end
  end
  return table.concat(out, "\n")
end
