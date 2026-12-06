import {readFile,writeFile,readdir} from 'node:fs/promises';
const arcadeTarget='dist/coconut-escape';
const {deflateSync}=await import('node:zlib');
function arcadePng(size){
 const raw=Buffer.alloc((size*4+1)*size);
 const palette={dark:[16,19,36,255],mint:[128,232,201,255],sea:[22,44,61,255],sun:[255,181,130,255],brown:[164,107,57,255],gold:[216,164,102,255],cream:[255,240,204,255],pink:[255,121,141,255]};
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  const a=x*512/size,b=y*512/size,d=Math.hypot(a-256,b-256);let c=palette.dark;
  if(d<179)c=palette.mint;if(d<167)c=palette.sea;
  if(d<158&&Math.hypot(a-256,b-237)<113&&b<293)c=palette.sun;
  if(a>205&&a<320&&b>268&&b<382)c=palette.brown;
  if(a>189&&a<335&&b>286&&b<365)c=palette.brown;
  if(a>214&&a<310&&b>288&&b<345)c=palette.gold;
  if(a>232&&a<290&&b>277&&b<292)c=palette.cream;
  if(b>195&&b<277&&Math.abs(a-(318-(b-195)*.38))<5)c=palette.cream;
  if(b>165&&b<230&&a>319-(b-165)*.74&&a<319+(b-165)*.57)c=palette.pink;
  if(a>147&&a<365&&b>406&&b<414)c=palette.mint;
  const offset=y*(size*4+1)+1+x*4;raw.set(c,offset);
 }
 const chunk=(name,data)=>{const type=Buffer.from(name),body=Buffer.concat([type,data]);let crc=0xffffffff;for(const byte of body){crc^=byte;for(let i=0;i<8;i++)crc=(crc>>>1)^((crc&1)?0xedb88320:0);}const head=Buffer.alloc(4),tail=Buffer.alloc(4);head.writeUInt32BE(data.length);tail.writeUInt32BE((crc^0xffffffff)>>>0);return Buffer.concat([head,body,tail]);};
 const ihdr=Buffer.alloc(13);ihdr.writeUInt32BE(size,0);ihdr.writeUInt32BE(size,4);ihdr[8]=8;ihdr[9]=6;
 return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',ihdr),chunk('IDAT',deflateSync(raw)),chunk('IEND',Buffer.alloc(0))]);
}
for(const size of [192,512])await writeFile(arcadeTarget+'/icon-'+size+'.png',arcadePng(size));
// Content-derived cache revision prevents stale game files after future releases.
const {createHash}=await import('node:crypto');
const hash=createHash('sha256');for(const file of (await readdir(arcadeTarget)).sort())if(file!=='sw.js'){hash.update(file);hash.update(await readFile(arcadeTarget+'/'+file));}
await writeFile(arcadeTarget+'/sw.js',(await readFile(arcadeTarget+'/sw.js','utf8')).replace('__ARCADE_REVISION__',hash.digest('hex').slice(0,20)));
