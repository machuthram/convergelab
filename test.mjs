import test from 'node:test';import assert from 'node:assert/strict';import vm from 'node:vm';import {readFileSync} from 'node:fs';
const source=readFileSync(new URL('./index.html',import.meta.url),'utf8').split('<script>')[1].split('// BEGIN UI')[0];
const c=vm.createContext({});vm.runInContext(source,c);const f=s=>vm.runInContext(s,c);
test('exact second-order trend estimates correct order and continuum',()=>{const r=f('convergence([[1,88000],[.5,82000],[.25,80500],[.125,80125]],1)');assert.ok(Math.abs(r.p-2)<1e-12);assert.ok(Math.abs(r.extrap-80000)<1e-8);assert.equal(r.recommendation.h,.25);assert.ok(r.gci>0)});
test('oscillatory and unequal refinements suppress extrapolation',()=>{assert.equal(f('convergence([[1,103],[.5,98],[.25,100]],1).p'),null);assert.equal(f('convergence([[1,103],[.5,102],[.4,101]],1).p'),null)});
test('zero reference has undefined relative error',()=>{assert.equal(f('convergence([[.1,0],[.2,1]],1).rows[1].diff'),null);assert.equal(f('convergence([[.1,0],[.2,1]],1).recommendation'),null)});
test('rejects duplicate or nonpositive resolution and invalid tolerance',()=>{assert.throws(()=>f('convergence([[1,2],[1,4]],1)'));assert.throws(()=>f('convergence([[0,2],[1,4]],1)'));assert.throws(()=>f('convergence([[1,2],[2,4]],0)'))});
test('screen only recommends contiguous fine-side passing levels',()=>{assert.equal(f('convergence([[1,100],[2,110],[3,100]],5).recommendation'),null)});
