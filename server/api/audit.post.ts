import {createAuditOperatorHttp} from '@nuxt-layers/audit/operator-server'
import {operation} from '../utils/audit'
import {requireAuditTestAccess} from '../utils/acceptance-auth'
type Event=Parameters<typeof getRequestHeader>[0]
const handle=createAuditOperatorHttp<Event>({
 operator:(_,request)=>operation(request),guard:requireAuditTestAccess,getHeader:getRequestHeader,
 async readRawBody(event,maxBytes){const chunks:Buffer[]=[];let size=0;for await(const part of event.node.req){const chunk=Buffer.from(part);size+=chunk.length;if(size>maxBytes)throw Error('Body limit exceeded');chunks.push(chunk)}return Buffer.concat(chunks).toString('utf8')}
})
export default defineEventHandler(async event=>{const response=await handle(event);setResponseStatus(event,response.statusCode);return response.body})
