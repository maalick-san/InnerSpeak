const { chromium } = require('playwright');
const fs = require('fs');
(async () => {
  const out = process.argv[2], b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const errs = [];
  const p = await b.newPage({ viewport: { width: 1360, height: 860 } });
  p.on('console', m => m.type() === 'error' && errs.push(m.text().slice(0, 200)));
  p.on('pageerror', e => errs.push('PAGEERR ' + e.message.slice(0, 200)));
  await p.goto('http://localhost:8731/brand-tool.html', { waitUntil: 'networkidle' });
  await p.waitForTimeout(1500);
  const r = {};
  r.webgl = await p.evaluate(() => !!document.createElement('canvas').getContext('webgl'));
  r.cells = await p.evaluate(() => __tool.cells);
  r.vmime = await p.evaluate(() => __tool.VMIME);
  await p.screenshot({ path: out + '/tool_default.png' });
  // every object and pairing draws something
  r.objects = {};
  for (const o of ['Mark', 'Candles', 'Knot', 'Sphere', 'Gem', 'Ring']) { await p.click(`[data-obj="${o}"]`); await p.waitForTimeout(250); r.objects[o] = await p.evaluate(() => __tool.cells); }
  r.views = {};
  for (const v of ['Front', '3/4', 'Side', 'Hero']) { await p.click(`[data-view="${v}"]`); await p.waitForTimeout(250); r.views[v] = await p.evaluate(() => __tool.cells); }
  // slider extremes
  const ext = async (k, v) => { await p.evaluate(([k, v]) => __tool.set(k, v), [k, v]); await p.waitForTimeout(200); return p.evaluate(() => __tool.cells); };
  await p.click('[data-obj="Knot"]'); await p.click('[data-view="3/4"]');
  r.ext = { cell8: await ext('cell', 8), cell36: await ext('cell', 36) };
  await ext('cell', 16);
  r.ext.margin0 = await ext('margin', 0); r.ext.margin45 = await ext('margin', .45); await p.screenshot({ path: out + '/tool_margin_max.png' }); await ext('margin', .14);
  r.ext.shadow0 = await ext('shadow', 0); r.ext.shadow95 = await ext('shadow', .95); await p.screenshot({ path: out + '/tool_shadow_max.png' }); await ext('shadow', .55);
  r.ext.levelsLow = await ext('levels', .5); r.ext.levelsHigh = await ext('levels', 1.6); await ext('levels', 1);
  r.ext.l1max = await ext('l1', .4); r.order = await p.evaluate(() => [__tool.S.l1, __tool.S.l2, __tool.S.l3, __tool.S.l4]);
  await p.click('#reset'); r.afterReset = await p.evaluate(() => [__tool.S.cell, __tool.S.l1, __tool.S.object]);
  for (let i = 0; i < 4; i++) { await p.evaluate(i => __tool.set('pair', i), i); await p.waitForTimeout(150); await p.screenshot({ path: `${out}/tool_pair${i}.png`, clip: { x: 20, y: 60, width: 760, height: 740 } }); }
  await p.evaluate(() => __tool.set('pair', 0));
  // keyboard
  await p.locator('h1').click();
  await p.keyboard.press('Space'); r.spacePauses = await p.evaluate(() => __tool.S.rotate);
  await p.keyboard.press('Control+z'); r.undoRestores = await p.evaluate(() => __tool.S.rotate);
  // exports
  const save = async kind => p.evaluate(async kind => { const bl = await __tool.exportAs(kind); const a = new Uint8Array(await bl.arrayBuffer()); document.getElementById('dlg').close(); return { type: bl.type, size: bl.size, head: [...a.slice(0, 12)] , b64: btoa(String.fromCharCode(...a.slice(0, 1))) && null, bytes: Array.from(a) }; }, kind);
  for (const k of ['png', 'gif', 'video']) {
    try { const t0 = Date.now(); const e = await save(k); const ext = k === 'video' ? (e.type.includes('mp4') ? 'mp4' : 'webm') : k; fs.writeFileSync(`${out}/export.${ext}`, Buffer.from(e.bytes)); r['export_' + k] = { type: e.type, kb: Math.round(e.size / 1024), ms: Date.now() - t0, head: Buffer.from(e.head).toString('latin1').replace(/[^\x20-\x7e]/g, '.') }; }
    catch (err) { r['export_' + k] = 'FAILED ' + err.message.slice(0, 160); }
  }
  await p.evaluate(() => __tool.set('alpha', true)); const pa = await save('png'); fs.writeFileSync(out + '/export_alpha.png', Buffer.from(pa.bytes)); await p.evaluate(() => __tool.set('alpha', false));
  // dialog preview appears from the button
  await p.click('[data-x="png"]'); await p.waitForSelector('#dlg[open]'); r.dialog = await p.evaluate(() => ({ title: dlgT.textContent, hasImg: !!dlgB.querySelector('img'), dl: dlgA.download })); await p.screenshot({ path: out + '/tool_dialog.png' }); await p.keyboard.press('Escape');
  // custom model (a single triangle as glTF)
  r.gltf = await p.evaluate(async () => { const f = new Float32Array([0, 0, 0, 1, 0, 0, 0, 1, 0]); const b64 = btoa(String.fromCharCode(...new Uint8Array(f.buffer)));
    const j = { asset: { version: '2.0' }, scene: 0, scenes: [{ nodes: [0] }], nodes: [{ mesh: 0 }], meshes: [{ primitives: [{ attributes: { POSITION: 0 } }] }], buffers: [{ uri: 'data:application/octet-stream;base64,' + b64, byteLength: 36 }], bufferViews: [{ buffer: 0, byteLength: 36 }], accessors: [{ bufferView: 0, componentType: 5126, count: 3, type: 'VEC3', min: [0, 0, 0], max: [1, 1, 0] }] };
    await __tool.loadGLB(new TextEncoder().encode(JSON.stringify(j)).buffer); await new Promise(r => setTimeout(r, 400)); return __tool.cells; });
  // mobile
  const m = await b.newPage({ viewport: { width: 390, height: 800 } });
  await m.goto('http://localhost:8731/brand-tool.html', { waitUntil: 'networkidle' }); await m.waitForTimeout(800);
  r.mHscroll = await m.evaluate(() => document.documentElement.scrollWidth > innerWidth);
  await m.screenshot({ path: out + '/tool_mobile.png' });
  console.log(JSON.stringify(r, null, 1)); console.log('ERRORS', JSON.stringify(errs));
  await b.close();
})();
