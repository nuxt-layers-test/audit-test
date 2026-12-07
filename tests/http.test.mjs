import assert from 'node:assert/strict'
import {test} from 'node:test'
const origin='http://127.0.0.1:3101',token=process.env.AUDIT_ACCEPTANCE_TOKEN,source='audit-test'
assert.match(token??'',/^[a-f0-9]{64}$/)
async function call(body,headers={}){const res=await fetch(origin+(body.operation==='fixture'?'/api/audit-fixture':'/api/audit')),{method:'POST',headers:{Origin:origin,'Content-Type':'application/json','x-audit-test-token':token,...headers},body:JSON.stringify(body)});return {http:res.status,body:await res.json()}}
test('durable real-provider intake, query and protected controls',async()=>{
 const fixture=await call({operation:'fixture'});assert.equal(fixture.body.status,'accepted')
 const evidenceId=fixture.body.evidenceId
 const detail=await call({operation:'detail',input:{source,purpose:'acceptance',evidenceId}});assert.equal(detail.body.status,'ok');assert.equal(detail.body.evidence.evidenceId,evidenceId)
 assert.equal((await call({operation:'verify',input:{source}})).body.status,'verified')
 const hold=await call({operation:'record',input:{source,requestId:crypto.randomUUID(),kind:'hold',reference:evidenceId,reason:'acceptance'}});assert.equal(hold.body.status,'accepted')
 assert.equal((await call({operation:'record',input:{source,requestId:crypto.randomUUID(),kind:'dispose',reference:evidenceId,reason:'acceptance'}})).body.status,'rejected')
})
test('invalid token, cross-origin and forged scope refused',async()=>{
 assert.equal((await call({operation:'fixture'},{'x-audit-test-token':'0'.repeat(64)})).http,403)
 assert.equal((await call({operation:'fixture'},{Origin:'http://example.invalid'})).http,403)
 assert.equal((await call({operation:'query',input:{source:'other',purpose:'acceptance'}})).body.status,'rejected')
 assert.equal((await call({operation:'submit',input:{source}})).body.status,'rejected')
})

test('operator rejects surplus scope and unsupported media before dispatch',async()=>{
 for(const operation of ['health','verify','coverage'])assert.equal((await call({operation,input:{source,tenantId:'forged'}})).body.code,'AUDIT_INVALID_OPERATOR_REQUEST')
 assert.equal((await call({operation:'health',input:{source}},{'Content-Type':'text/plain'})).http,415)
 assert.equal((await call({operation:'health',input:{source}},{'x-audit-test-token':'0'.repeat(64)})).http,403)
})
