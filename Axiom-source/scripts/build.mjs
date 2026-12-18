import {readFile,writeFile,mkdir,readdir,cp,access} from 'node:fs/promises';
import {resolve,extname} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=resolve(fileURLToPath(new URL('..',import.meta.url)));
const publicRoot=resolve(root,'public');
const types={'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.mjs':'application/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.json':'application/json'};
const assets={};
async function walk(dir,prefix=''){for(const e of await readdir(dir,{withFileTypes:true})){const rel=`${prefix}/${e.name}`;if(e.isDirectory())await walk(resolve(dir,e.name),rel);else if(types[extname(e.name)])assets[rel]={body:await readFile(resolve(dir,e.name),'utf8'),type:types[extname(e.name)]};}}
await walk(publicRoot);
const content=await readFile(resolve(root,'src/content.mjs'),'utf8'),learning=await readFile(resolve(root,'src/learning.mjs'),'utf8');
assets['/content.mjs']={body:content,type:types['.mjs']};assets['/learning.mjs']={body:learning,type:types['.mjs']};
let worker=await readFile(resolve(root,'src/worker.mjs'),'utf8');worker=worker.replace(/^import .*;\r?\n/gm,'');
const bundle=`const ASSETS=${JSON.stringify(assets)};\n${content.replace(/^export /gm,'')}\n${learning.replace(/^export /gm,'')}\n${worker}`;
await mkdir(resolve(root,'dist/server'),{recursive:true});await mkdir(resolve(root,'dist/.openai'),{recursive:true});
await writeFile(resolve(root,'dist/server/index.js'),bundle);
// Static hosting is independent of the optional ChatGPT Sites configuration.
await mkdir(resolve(root,'dist/client'),{recursive:true});
await cp(publicRoot,resolve(root,'dist/client'),{recursive:true});
await writeFile(resolve(root,'dist/client/content.mjs'),content);
await writeFile(resolve(root,'dist/client/learning.mjs'),learning);
try {
 await access(resolve(root,'.openai/hosting.json'));
 await cp(resolve(root,'.openai/hosting.json'),resolve(root,'dist/.openai/hosting.json'));
 await cp(resolve(root,'drizzle'),resolve(root,'dist/.openai/drizzle'),{recursive:true});
} catch(error) {
 if(error.code!=='ENOENT')throw error;
 console.log('Sites hosting metadata absent; static frontend build remains available.');
}
console.log(JSON.stringify({built:true,workerBytes:Buffer.byteLength(bundle),assets:Object.keys(assets).length,dependencies:0}));