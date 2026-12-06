import {randomBytes} from 'node:crypto'
import {writeFileSync,readFileSync} from 'node:fs'
const path=new URL('../.env.audit-test',import.meta.url)
try{writeFileSync(path,'AUDIT_ACCEPTANCE_TOKEN='+randomBytes(32).toString('hex')+'\n',{flag:'wx',mode:0o600})}catch(e){if(e.code!=='EEXIST'||!/^AUDIT_ACCEPTANCE_TOKEN=[a-f0-9]{64}\r?\n?$/.test(readFileSync(path,'utf8')))throw e}
console.log('Local acceptance credential ready; do not share it.')
