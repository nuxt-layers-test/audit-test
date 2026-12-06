import {readFile} from 'node:fs/promises'
const files=['nuxt.config.ts','app/app.vue','app/assets/css/acceptance.css','scripts/pool.mjs','server/utils/audit.ts','server/api/audit.post.ts']
let lines=0
for(const path of files)lines+=(await readFile(new URL('../'+path,import.meta.url),'utf8')).split('\n').filter(x=>x.trim()&&!x.trim().startsWith('//')).length
console.log('Nuxt composition lines:',lines)
if(lines>50)throw Error('Composition budget exceeded')
