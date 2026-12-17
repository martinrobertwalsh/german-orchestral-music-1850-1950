import fs from 'node:fs';
import path from 'node:path';
const root=process.argv[2]||'dist';
const limit=Number(process.env.SITE_SIZE_LIMIT_BYTES||900000000);
if(!fs.existsSync(root))throw new Error('Published site directory missing: '+root);
function size(p){return fs.readdirSync(p,{withFileTypes:true}).reduce((n,f)=>n+(f.isDirectory()?size(path.join(p,f.name)):fs.statSync(path.join(p,f.name)).size),0);}
const bytes=size(root);
console.log('Published site: '+(bytes/1000000).toFixed(1)+' MB; safety ceiling: '+(limit/1000000).toFixed(0)+' MB (GitHub limit: 1 GB).');
if(bytes>=limit){console.error('STOP: Use the next German collection for new recordings. Do not publish this volume at or above the safety ceiling.');process.exit(1);}
if(bytes>=800000000)console.warn('Approaching capacity: add new recordings to the next German collection.');
