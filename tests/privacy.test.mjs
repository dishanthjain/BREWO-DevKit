import test from 'node:test';
import assert from 'node:assert/strict';
import {policyPages,publisher,optionalKeys,preferenceKey,normalizeChoice,preferenceAllowed} from '../app/policies.mjs';
test('optional local preferences default off and accept only an explicit opt-in',()=>{
 for(const invalid of [null,undefined,false,true,'',{},'decline','other'])assert.equal(preferenceAllowed(invalid),false);
 assert.equal(preferenceAllowed('allow'),true);assert.equal(normalizeChoice('decline'),'decline');assert.equal(normalizeChoice('unknown'),null);
});
test('local preference keys are only non-content settings',()=>{
 assert.deepEqual(optionalKeys,['devkit-theme','devkit-favorites','devkit-recent']);assert.ok(!optionalKeys.includes(preferenceKey));
});
test('all three policies disclose business contact, no payment flow and local handling',()=>{
 assert.deepEqual(Object.keys(policyPages),['privacy','terms','refunds']);assert.match(publisher.email,/^[^@]+@[^@]+$/);
 assert.match(JSON.stringify(policyPages.privacy),/No tracking cookies/);assert.match(JSON.stringify(policyPages.refunds),/no in-app transaction to refund/);
 assert.match(JSON.stringify(policyPages.terms),/mandatory consumer remedies/);
});
