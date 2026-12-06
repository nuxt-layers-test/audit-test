import assert from 'node:assert/strict'
import {chromium} from 'playwright'
const origin='http://127.0.0.1:3101',token=process.env.AUDIT_ACCEPTANCE_TOKEN
assert.match(token??'',/^[a-f0-9]{64}$/)
const browser=await chromium.launch({channel:'msedge',headless:false})
try{
 const context=await browser.newContext({viewport:null})
 // Scope the synthetic fixture credential to this local API only.
 await context.route(origin+'/api/audit',route=>route.continue({headers:{...route.request().headers(),'x-audit-test-token':token}}))
 const page=await context.newPage()
 await page.goto(origin)
 await page.getByRole('heading',{name:'Audit',exact:true}).waitFor()
 console.log('Local authorised review browser; close the window to finish.')
 await new Promise(resolve=>{page.once('close',resolve);browser.once('disconnected',resolve)})
}finally{await browser.close()}
