// Isolated test-only intake; never exposed through the public Audit operator bridge.
import {seed} from '../utils/audit'
import {requireAuditTestAccess} from '../utils/acceptance-auth'
export default defineEventHandler(async event=>{requireAuditTestAccess(event);try{return await seed()}catch{return {status:'unavailable',code:'AUDIT_UNAVAILABLE'}}})
