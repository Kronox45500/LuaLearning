"""Vérification de l'interface dans un vrai navigateur (Playwright) : niveaux, en-tête, sommaire, encadrés, exercices."""
import asyncio, json, pathlib, sys
from playwright.async_api import async_playwright
URL = (pathlib.Path(__file__).parent.parent / "local.html").resolve().as_uri()
LEVELS = ['deb-','deb=','deb+','int-','int=','int+','avance','expert']
TIT = {'-':'En clair','=':"L'essentiel",'+':'En bref'}
VT = {'-':'Vocabulaire et rappels','=':'Vocabulaire du programmeur','+':'Pour les développeurs'}
TIER = {'deb-':'-','deb=':'=','deb+':'+','int-':'-','int=':'=','int+':'+','avance':'=','expert':'+'}
async def main():
    probs=[]
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={'width':1440,'height':900})
        errs=[]; pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(URL); await pg.wait_for_timeout(500)
        if await pg.locator('.card').count()!=8: probs.append('page niveaux: 8 cartes attendues')
        for lv in LEVELS:
            # change de niveau via le bouton de l'en-tête
            await pg.click('#lvl'); await pg.wait_for_timeout(150)
            await pg.click(f'[data-level="{lv}"]'); await pg.wait_for_timeout(150)
            head = await pg.inner_text('#lvl'); prog = await pg.inner_text('#prog')
            studs = await pg.locator('#studs li').count()
            path = await pg.evaluate("[...document.querySelectorAll('#toc > button[data-id] .n')].filter(n=>/^\\d+$/.test(n.textContent)).length")
            total = int(prog.split('/')[1].split()[0])
            print(f'{lv:7} | {head} | {prog} | studs={studs} | sommaire={path}')
            if studs!=total or path!=total: probs.append(f'{lv}: compteurs incohérents')
            ids = await pg.evaluate("[...document.querySelectorAll('#toc > button[data-id]')].map(b=>b.dataset.id).filter(i=>!['bac-a-sable','lexique','niveau','projets'].includes(i))")
            for i in ids:
                await pg.evaluate(f"location.hash='{i}'"); await pg.wait_for_timeout(60)
                idee = await pg.locator('.idee b').all_inner_texts(); voc = await pg.locator('.voc h3').all_inner_texts()
                t = TIER[lv]
                if idee!=[TIT[t]] or voc!=[VT[t]]: probs.append(f'{lv}/{i}: encadrés {idee} {voc}')
            # lexique
            await pg.click('button[data-id="lexique"]'); await pg.wait_for_timeout(100)
            n = await pg.locator('.lex div').count()
            if n<40: probs.append(f'{lv}: lexique trop court ({n})')
        # tous les exercices via l'interface (niveau expert)
        allids = await pg.evaluate("LESSONS.filter(l=>l.x).map(l=>l.id)") if False else None
        ids = await pg.evaluate("[...document.querySelectorAll('#toc button[data-id]')].map(b=>b.dataset.id).filter(i=>!['bac-a-sable','lexique','niveau','projets'].includes(i))")
        for i in ids:
            await pg.evaluate(f"location.hash='{i}'"); await pg.wait_for_timeout(80)
            await pg.click('#showSol'); await pg.click('#loadSol'); await pg.click('#check'); await pg.wait_for_timeout(120)
            r = await pg.inner_text('#res')
            if 'réussi' not in r: probs.append(f'exercice {i}: {r}')
            await pg.click('#reset'); await pg.click('#check'); await pg.wait_for_timeout(120)
            r = await pg.inner_text('#res')
            if 'réussi' in r: probs.append(f'exercice {i}: le code de départ passe')
        print('exercices testés :', len(ids))
        # progression conservée et visible
        await pg.click('#lvl'); await pg.click('[data-level="deb-"]'); await pg.wait_for_timeout(150)
        print('après exercices, Débutant − :', await pg.inner_text('#prog'), '| studs allumés :', await pg.locator('#studs li.on').count())
        await pg.screenshot(path='/tmp/after.png')
        # bibliothèque de projets
        await pg.goto(URL+'#projets'); await pg.wait_for_timeout(200)
        nb = await pg.locator('.card').count(); total = await pg.evaluate('BIBLIO.length')
        if nb != total: probs.append(f'bibliothèque : {nb} cartes au lieu de {total}')
        await pg.click('[data-filtre="Expert"]'); await pg.wait_for_timeout(100)
        if await pg.locator('.card').count() != await pg.evaluate("BIBLIO.filter(p=>p.niv==='Expert').length"): probs.append('filtre Expert')
        await pg.click('[data-filtre="Tous"]'); await pg.click('[data-cat="Modélisation 3D"]'); await pg.wait_for_timeout(100)
        if await pg.locator('.card').count() != 8: probs.append('filtre Modélisation 3D')
        await pg.click('[data-cat="Toutes"]')
        pids = await pg.evaluate("BIBLIO.map(p=>p.id)")
        for pid in pids:
            await pg.evaluate(f"location.hash='proj-{pid}'"); await pg.wait_for_timeout(80)
            await pg.click('#run'); await pg.wait_for_timeout(150)
            for _ in range(2):
                await pg.click('.sim[data-sim="__toucherTout()"]'); await pg.wait_for_timeout(60)
            errs_out = await pg.locator('#out .e').all_inner_texts()
            nfiles = await pg.locator('.file').count()
            if errs_out: probs.append(f'projet {pid}: {errs_out[:2]}')
            if nfiles < 1: probs.append(f'projet {pid}: aucun fichier affiché')
        print('projets testés :', len(pids))
        await pg.evaluate("location.hash='proj-maison'"); await pg.wait_for_timeout(150); await pg.click('#run'); await pg.wait_for_timeout(300); await pg.screenshot(path='/tmp/maison.png')
        await pg.evaluate("location.hash='proj-oeufs-familiers'"); await pg.wait_for_timeout(150)
        await pg.screenshot(path='/tmp/projet.png')
        await pg.goto(URL+'#projets'); await pg.wait_for_timeout(200); await pg.screenshot(path='/tmp/biblio.png')
        m = await b.new_page(viewport={'width':390,'height':844}); await m.goto(URL+'#projet-gacha'); await m.wait_for_timeout(500)
        w = await m.evaluate('document.documentElement.scrollWidth'); 
        if w>390: probs.append(f'mobile: largeur {w}px')
        await m.screenshot(path='/tmp/mobile.png')
        await b.close()
    print('erreurs JS :', errs)
    print('PROBLÈMES :', probs or 'aucun')
asyncio.run(main())
