import test from 'node:test';import assert from 'node:assert/strict';
import {destination,redirectHtml,recoveryHtml,CANONICAL} from './canonical-campus.mjs';
test('all former entrances share the canonical host and preserve only supported tool context',()=>{assert.equal(destination('/BitForward/'),CANONICAL);assert.equal(destination('/bitforward'),CANONICAL);assert.equal(destination('/BitForward/laboratorio.html','?herramienta=gas&token=secret&email=private&redirect=https://evil.test'),CANONICAL+'?view=tools&tool=gas');assert.equal(destination('/BitForward/laboratorio.html','?herramienta=https://evil.test'),CANONICAL+'?view=tools');assert.equal(destination('/BitForward/misiones/009-ethereum-y-gas.html'),CANONICAL+'?view=missions&mission=009');for(const p of ['ruta.html','practica.html','diagnostico.html'])assert.equal(destination(p),CANONICAL+'?view=route');});
test('redirect has no-js link, canonical and no-referrer, recovery never transmits or removes local storage',()=>{const h=redirectHtml('laboratorio.html');assert.ok(h.includes('http-equiv="refresh"'));assert.ok(h.includes('location.replace'));assert.ok(h.includes('name="referrer" content="no-referrer"'));assert.ok(h.includes('recuperar.html'));const recovery=recoveryHtml();assert.match(recovery,/bitforward-learning-v1/);assert.match(recovery,/bitforward-btc-hypotheses-v1/);assert.ok(!/fetch\(|removeItem|localStorage.clear|location.replace/.test(recovery));assert.match(recovery,/bitforward-learning-backup-v1/);});

test('the old BTC market opens the BTC classroom with and without JavaScript', () => {
  const target = CANONICAL + '?view=btc';
  assert.equal(destination('/BitForward/mercado.html', '?herramienta=gas&extra=discard'), target);
  const html = redirectHtml('mercado.html');
  assert.ok(html.includes('href="' + target + '"'));
  assert.ok(html.includes('content="2;url=' + target + '"'));
});
