'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const qa = path.join(root, 'out', 'qa');
const {styles} = JSON.parse(fs.readFileSync(path.join(root, 'styles/catalog.json'), 'utf8'));
let chromium;
try {
  ({chromium} = require('playwright-core'));
} catch (error) {
  if (error.code !== 'MODULE_NOT_FOUND') throw error;
  console.error('Gallery QA requires playwright-core. Install the hwagong renderer and point NODE_PATH at its node_modules, or install playwright-core and its matching Chromium.');
  process.exit(1);
}

async function check() {
  assert(styles.length >= 2, 'Gallery needs multiple styles to test switching.');
  assert.equal(new Set(styles.map(s => s.id)).size, styles.length, 'Duplicate style IDs');
  for (const style of styles) {
    assert(fs.statSync(path.join(root, style.guide_file)).isFile(), style.guide_file);
  }
  fs.mkdirSync(qa, {recursive:true});
  const browser = await chromium.launch({headless:true});
  try {
    const page = await browser.newPage({viewport:{width:1280,height:900}, permissions:['clipboard-read','clipboard-write']});
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    // Serve repository files through Playwright. No deployment or network is needed.
    await page.route('**/*', route => {
      const url = new URL(route.request().url());
      if (url.origin !== 'https://gallery.test') return route.abort();
      const file = path.resolve(root, '.' + (url.pathname === '/' ? '/index.html' : url.pathname));
      if (!file.startsWith(root + path.sep) || !fs.existsSync(file)) return route.fulfill({status:404,body:''});
      return route.fulfill({path:file});
    });
    await page.goto('https://gallery.test/');
    await page.locator('.card').nth(styles.length - 1).waitFor();
    const frames = await page.locator('.card').evaluateAll(cards => cards.map(card => {
      const canvas = card.querySelector('canvas');
      const ctx = canvas.getContext('2d');
      const id = card.dataset.style;
      const first = canvas.toDataURL();
      window.CartoonScenes.draw(ctx,id,4.1,canvas.width,canvas.height);
      const moves = canvas.toDataURL() !== first;
      window.CartoonScenes.draw(ctx,id,2.25,canvas.width,canvas.height);
      return {id, moves, seekable:canvas.toDataURL() === first, enabled:!card.querySelector('.play').disabled};
    }));
    assert.deepEqual(frames.map(f => f.id), styles.map(s => s.id));
    for (const f of frames) assert(f.moves && f.seekable && f.enabled, JSON.stringify(f));

    const visible = page.locator('.card:visible');
    for (const category of new Set(styles.map(s => s.category))) {
      await page.locator('[data-category="' + category + '"]').click();
      assert.equal(await visible.count(), styles.filter(s => s.category === category).length);
    }
    await page.locator('[data-category=all]').click();
    await page.locator('#search').fill(styles[0].id);
    assert.equal(await visible.first().getAttribute('data-style'), styles[0].id);
    await page.locator('#search').fill('검색 결과 없는 검증 문자열');
    assert.equal(await visible.count(),0);
    assert(await page.locator('#status').isVisible());
    await page.locator('#search').fill('');
    assert.equal(await visible.count(),styles.length);

    await page.locator('.play').first().click();
    await page.locator('.play').nth(1).click();
    assert.equal(await page.locator('.play[aria-pressed=true]').count(),1);
    assert.equal(await page.locator('.play').nth(1).getAttribute('aria-pressed'),'true');
    await page.locator('#copy-install').scrollIntoViewIfNeeded();
    await page.waitForFunction(() => !document.querySelector('.play[aria-pressed=true]'));
    await page.locator('.copy').first().click();
    assert.equal(await page.evaluate(() => navigator.clipboard.readText()), styles[0].prompt);
    await page.evaluate(() => Object.defineProperty(navigator,'clipboard',{configurable:true,value:undefined}));
    await page.locator('.copy').first().click();
    assert(await page.locator('#copy-dialog').isVisible());
    assert.equal(await page.locator('#copy-dialog textarea').inputValue(), styles[0].prompt);
    await page.keyboard.press('Escape');

    for (const width of [320,390,768,1280]) {
      await page.setViewportSize({width,height:900});
      await page.evaluate(() => scrollTo(0,0));
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'Overflow at ' + width);
      if (width === 390 || width === 1280) await page.screenshot({path:path.join(qa,'gallery-' + width + '.jpg'),quality:80});
    }

    // Optional docs artifact uses the same real gallery, with contact-sheet spacing.
    if (process.argv.includes('--contact-sheet')) {
      await page.addStyleTag({content:`
        #cards { grid-template-columns: repeat(4,minmax(0,1fr)); gap:20px 14px; padding:14px; background:var(--paper) }
        #cards .summary,#cards .actions,#cards .swatches { display:none }
        #cards .legend { margin:6px 0 2px; font-size:13px }
        #cards h3 { font-size:21px }
      `});
      const docs = path.join(root,'docs');
      fs.mkdirSync(docs,{recursive:true});
      await page.locator('#cards').screenshot({path:path.join(docs,'gallery-contact.jpg'),quality:86});
    }
    assert.deepEqual(errors,[]);
    console.log('PASS: ' + styles.length + ' catalog entries and guides, moving/seekable previews, search, filters, single player, offscreen pause, clipboard fallback and four widths. QA screenshots: out/qa/');
  } finally {
    await browser.close();
  }
}

check().catch(error => { console.error(error.message); process.exitCode = 1; });
