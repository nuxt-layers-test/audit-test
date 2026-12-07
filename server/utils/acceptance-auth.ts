import { timingSafeEqual } from 'node:crypto'
type Event=Parameters<typeof getRequestHeader>[0]
export function requireAuditTestAccess(event:Event){
 setResponseHeader(event,'Cache-Control','private, no-store')
 const token=process.env.AUDIT_ACCEPTANCE_TOKEN,provided=getRequestHeader(event,'x-audit-test-token'),peer=getRequestIP(event,{xForwardedFor:false})
 if(process.env.NODE_ENV!=='development'||getRequestHeader(event,'host')!=='127.0.0.1:3101'||(peer&&!['127.0.0.1','::1','::ffff:127.0.0.1'].includes(peer))||getRequestHeader(event,'origin')!=='http://127.0.0.1:3101'||!token||!/^[a-f0-9]{64}$/.test(token)||!provided||!/^[a-f0-9]{64}$/.test(provided)||!timingSafeEqual(Buffer.from(token),Buffer.from(provided)))throw createError({statusCode:403})
}
