import assert from 'node:assert/strict'
import {test} from 'node:test'
import {createAudit} from '@nuxt-layers/audit'
import {createAuditRelay} from '@nuxt-layers/audit/relay'
test('public headless entry rejects missing mandatory persistence',()=>{assert.throws(()=>createAudit({}))})
test('relay never checkpoints uncertain custody',async()=>{let count=0;const relay=createAuditRelay({audit:{submit:async()=>({status:'uncertain',code:'AUDIT_CUSTODY_UNCERTAIN'})},source:{claim:async()=>({claimId:'test',event:{},assertion:{sourceEventId:'test'}}),checkpoint:async()=>{count++;return {status:'recorded'}}}});assert.equal((await relay.runOne()).status,'pending');assert.equal(count,0)})
