import assert from 'node:assert/strict'
import {test} from 'node:test'
const origin='http://127.0.0.1:3101',token=process.env.AUDIT_ACCEPTANCE_TOKEN
assert.match(token??'',/^[a-f0-9]{64}$/)
const post=async(headers={})=>fetch(origin+'/api/audit-fixture',{method:'POST',headers:{Origin:origin,'Content-Type':'application/json',...headers},body:'{"operation":"fixture"}'})
async function ready(){
 for(let attempt=0;attempt<90;attempt++){
  try{const response=await post();if(response.status!==503)return response;await response.body?.cancel()}catch(error){if(attempt===89)throw error}
  await new Promise(resolve=>setTimeout(resolve,1000))
 }
 throw Error('Nuxt development server did not become ready')
}
test('unauthenticated HTTP route refuses before provider access',async()=>{
 const response=await ready()
 assert.equal(response.status,403,(await response.text()).slice(0,4000))
})
test('valid local credential reaches fixture and fails closed without provider',async()=>{
 const response=await post({'x-audit-test-token':token})
 const body=await response.text()
 assert.equal(response.status,200,body.slice(0,4000))
 assert.deepEqual(JSON.parse(body),{status:'unavailable',code:'AUDIT_UNAVAILABLE'})
})
