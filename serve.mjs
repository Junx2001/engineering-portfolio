import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';

const dev = process.argv.includes('--dev');
const files = new Map([['/', ['index.html','text/html']], ['/index.html',['index.html','text/html']], ['/portfolio.css',['portfolio.css','text/css']], ['/portfolio.js',['portfolio.js','text/javascript']]]);
const hostIndex = process.argv.indexOf('--host');
const host = hostIndex < 0 ? '127.0.0.1' : process.argv[hostIndex+1];
const port = Number(process.env.PORT || (dev ? 3000 : 4173));
http.createServer(async (req,res) => {
  const file = files.get(req.url.split('?')[0]);
  if (!file) {res.writeHead(404).end(); return;}
  try {
    if (dev && file[0] === 'index.html' && spawnSync(process.execPath,['build.mjs']).status !== 0) throw Error('Build failed');
    const data = await readFile('dist/'+file[0]);
    res.writeHead(200,{'Content-Type':file[1]+'; charset=utf-8'}).end(data);
  } catch {res.writeHead(500).end('Build the portfolio before previewing.');}
}).listen(port,host,()=>console.log('Portfolio at http://'+host+':'+port));
