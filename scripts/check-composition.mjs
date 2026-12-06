import {readFile} from 'node:fs/promises'
const files=['nuxt.config.ts','app/app.vue','app/pages/index.vue','app/assets/css/acceptance.css','server/utils/pool.mjs','server/utils/audit.ts','server/api/audit.post.ts']
// The application-template Vite compatibility plugin is generic host toolchain setup,
// not Audit-specific composition. Exclude only that verified named block.
const genericVite=/^  \/\/ Nuxt's serial builders[^\n]*\n  \/\/ Vite's mutable config hook[^\n]*\n  vite: \{\n    plugins: \[\{\n      name: 'test-host-css-sourcemap-compatibility',[\s\S]*?\n    \}\],\n  \},\n/m
let lines=0
for(const path of files){
 const source=await readFile(new URL('../'+path,import.meta.url),'utf8')
 const composition=path==='nuxt.config.ts'?source.replace(genericVite,''):source
 lines+=composition.split('\n').filter(x=>x.trim()&&!x.trim().startsWith('//')).length
}
console.log('Nuxt composition lines:',lines)
if(lines>50)throw Error('Composition budget exceeded')
