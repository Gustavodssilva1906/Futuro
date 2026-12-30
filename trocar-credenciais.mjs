// Uso: node trocar-credenciais.mjs USUARIO_ATUAL SENHA_ATUAL NOVO_USUARIO NOVA_SENHA
// Recriptografa os dados do index.html com as novas credenciais. Requer Node 18+.
import {readFileSync,writeFileSync} from "node:fs";
import {pbkdf2Sync,randomBytes,createCipheriv,createDecipheriv} from "node:crypto";
const [,,ou,op,nu,np]=process.argv;
if(!np){console.log("Uso: node trocar-credenciais.mjs USUARIO_ATUAL SENHA_ATUAL NOVO_USUARIO NOVA_SENHA");process.exit(1)}
const f="index.html",h=readFileSync(f,"utf8"),re=/(<script id="blob" type="application\/json">)([\s\S]*?)(<\/script>)/,m=h.match(re);
const key=(u,p,s,i)=>pbkdf2Sync(u.trim().toLowerCase()+":"+p,s,i,32,"sha256");
const B=JSON.parse(m[2]),raw=Buffer.from(B.b,"base64"),d=createDecipheriv("aes-256-gcm",key(ou,op,Buffer.from(B.s,"base64"),B.i),raw.subarray(0,12));
d.setAuthTag(raw.subarray(raw.length-16));
let t;try{t=Buffer.concat([d.update(raw.subarray(12,raw.length-16)),d.final()])}catch{console.log("Credenciais atuais incorretas.");process.exit(1)}
const ns=randomBytes(16),iv=randomBytes(12),c=createCipheriv("aes-256-gcm",key(nu,np,ns,600000),iv),ct=Buffer.concat([c.update(t),c.final()]);
const nb={s:ns.toString("base64"),i:600000,b:Buffer.concat([iv,ct,c.getAuthTag()]).toString("base64")};
writeFileSync(f,h.replace(re,(_,a,__,z)=>a+JSON.stringify(nb)+z));
console.log("Credenciais atualizadas. Faça commit do index.html.");
