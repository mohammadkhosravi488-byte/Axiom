// Vercel does not supply ChatGPT Sites identity, D1 or R2 bindings.
// Never trust client-supplied Sites identity headers on this host.
export default function handler(request,response) {
 const url=new URL(request.url,'http://localhost');
 const route=request.query?.route||url.searchParams.get('route')||url.pathname.replace(/^\/api\//,'');
 response.setHeader('Cache-Control','private, no-store');
 response.setHeader('Content-Type','application/json');
 if(route==='status'&&request.method==='GET') {
  response.statusCode=200;
  response.end(JSON.stringify({user:null,storage:false,uploads:false,ai:false,billing:false,plan:null,hosting:'vercel',notice:'Device storage and guided practice are available. Cloud services are not connected on this host.'}));
  return;
 }
 response.statusCode=503;
 response.end(JSON.stringify({error:'This cloud service is not connected on Vercel. Your notebook remains available on this device.'}));
}