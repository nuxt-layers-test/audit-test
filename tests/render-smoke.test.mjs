import assert from 'node:assert/strict'
import {test} from 'node:test'
import {chromium} from 'playwright'
test('independent Audit page renders without database access',{timeout:60000},async()=>{
 const browser=await chromium.launch()
 try{
  const page=await browser.newPage(),errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
  page.on('response',r=>{if(r.status()>=400)errors.push('HTTP '+r.status()+' '+new URL(r.url()).pathname)})
  try{
   const response=await page.goto('http://127.0.0.1:3101/')
   assert.equal(response?.status(),200)
   await page.getByRole('heading',{name:'Audit',exact:true}).waitFor()
   assert.equal(await page.title(),'Audit acceptance | Nuxt Layers Test')
   await page.getByText('Accepted evidence',{exact:true}).waitFor()
   await page.getByText('Not checked',{exact:true}).waitFor()
   await page.getByRole('combobox',{name:'Evidence source',exact:true}).waitFor()
   await page.getByRole('button',{name:'Governed controls',exact:true}).click()
   await page.getByRole('combobox',{name:'Action',exact:true}).waitFor()
   await page.getByLabel('Action',{exact:true}).selectOption('hold')
   await page.getByText('Request a preservation hold on an evidence record.',{exact:true}).waitFor()
   assert.equal(await page.getByRole('button',{name:'Submit protected action'}).isDisabled(),true)
   await page.getByRole('button',{name:'Cancel',exact:true}).click()
   assert.equal(await page.getByLabel('Action',{exact:true}).inputValue(),'')
   await page.getByRole('button',{name:'Evidence',exact:true}).click()
   await page.getByRole('button',{name:'Apply filters'}).waitFor()
  }catch(error){throw new Error('Audit render: '+JSON.stringify({errors,body:(await page.locator('body').innerText()).slice(0,1500)}),{cause:error})}
 }finally{await browser.close()}
})
