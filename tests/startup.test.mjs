import assert from 'node:assert/strict'
import {test} from 'node:test'
const origin='http://127.0.0.1:3101'
test('unauthenticated HTTP route refuses before provider access',async()=>{
 const response=await fetch(origin+'/api/audit',{method:'POST',headers:{Origin:origin,'Content-Type':'application/json'},body:'{"operation":"fixture"}'})
 const body=await response.text()
 assert.equal(response.status,403,body.slice(0,4000))
})
