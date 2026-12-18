import {createServer} from 'node:http';
import {DatabaseSync} from 'node:sqlite';
import {mkdirSync,readFileSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
spawnSync(process.execPath,['scripts/build.mjs'],{stdio:'inherit'});
mkdirSync('.sites-runtime',{recursive:true});const sql=new DatabaseSync('.sites-runtime/axiom.sqlite');
try{sql.exec(readFileSync('drizzle/0000_axiom.sql','utf8'));}catch(e){if(!String(e).includes('already exists'))throw e;}
const DB={prepare(query){const statement=sql.prepare(query);return{bind(...args){return{async first(){return statement.get(...args)||null;},async all(){return{results:statement.all(...args)};},async run(){const r=statement.run(...args);return{meta:{changes:Number(r.changes)}};}};}};},async batch(statements){sql.exec('BEGIN');try{const results=[];for(const s of statements)results.push(await s.run());sql.exec('COMMIT');return results;}catch(e){sql.exec('ROLLBACK');throw e;}}};
const worker=(await import(pathToFileURL(resolve('dist/server/index.js')).href)).default;
const server=createServer(async(req,res)=>{try{const chunks=[];for await(const c of req)chunks.push(c);const data=Buffer.concat(chunks);const h=new Headers();for(const[k,v]of Object.entries(req.headers))if(v)h.set(k,Array.isArray(v)?v.join(','):v);h.delete('oai-authenticated-user-id');h.delete('oai-authenticated-user-email');
 // Explicit local-only developer identity. This adapter is never packaged.
 h.set('oai-authenticated-user-id','local-owner');h.set('oai-authenticated-user-email','local@axiom.test');h.set('oai-authenticated-user-full-name','Mohammad');
 const request=new Request(`http://127.0.0.1:4173${req.url}`,{method:req.method,headers:h,...(data.length?{body:data}:{} )});const response=await worker.fetch(request,{DB},{ });res.writeHead(response.status,Object.fromEntries(response.headers));res.end(Buffer.from(await response.arrayBuffer()));}catch(e){res.writeHead(500);res.end(String(e));}});
server.listen(4173,'127.0.0.1',()=>console.log('Axiom preview: http://127.0.0.1:4173'));
