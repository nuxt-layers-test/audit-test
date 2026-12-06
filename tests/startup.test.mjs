import assert from 'node:assert/strict'
import {test} from 'node:test'
const origin='http://127.0.0.1:3101',token=process.env.AUDIT_ACCEPTANCE_TOKEN
assert.match(token??'',/^[a-f0-9]{64}$/)
const post=async(headers={})=>fetch(origin+'/api/audit',{method:'POST',headers:{Origin:origin,'Content-Type':'application/json',...headers},body:'{"operation":"fixture"}'})
test('unauthenticated HTTP route refuses before provider access',async()=>{
 const response=await post()
 assert.equal(response.status,403,(await response.text()).slice(0,4000))
})
test('valid local credential reaches fixture and fails closed without provider',async()=>{
 const response=await post({'x-audit-test-token':token})
 const body=await response.text()
 assert.equal(response.status,200,body.slice(0,4000))
 assert.deepEqual(JSON.parse(body),{status:'unavailable',code:'AUDIT_UNAVAILABLE'})
})
