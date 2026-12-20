import assert from 'node:assert/strict';
import { check, readAmount } from './model.mjs';
const cases = [
  {label:'short', v:['400','180','100'], yes:{gap:8000,surplus:0,costs:18000,loss:0}, msg:true},
  {label:'exact with decimals', v:['400.50','180.05','180.05'], yes:{gap:0,surplus:0,costs:18005,loss:0}},
  {label:'surplus', v:['400','180','220'], yes:{gap:0,surplus:4000,costs:18000,loss:0}},
  {label:'loss', v:['150','180','100'], yes:{loss:3000}},
  {label:'zero cost', v:['50','0','0'], yes:{gap:0,surplus:0,loss:0}},
];
for (const x of cases) {
  const r = check(x.v);
  for (const [k, v] of Object.entries(x.yes)) assert.equal(r[k], v, `${x.label}: ${k}`);
  assert.equal(Boolean(r.msg), !!x.msg, x.label + ' message');
  console.log('PASS', x.label);
}
assert.equal(readAmount('1,09'),109);
assert.equal(readAmount('-5'),null);
assert.equal(readAmount('1.234'),null);
assert.equal(readAmount(''),null);
assert.ok(check(['100','10','101']).fieldErrors[2]);
console.log('PASS invalid values');
