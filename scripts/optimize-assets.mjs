/** Optional design-time regeneration; never runs in the production/browser build. */
import fs from 'node:fs';
import {chromium} from 'playwright';
const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || '/usr/bin/google-chrome',args:['--no-sandbox']});
try {
 const page=await browser.newPage();
 for(const name of ['hero','community'])for(const width of [780,1080]){
  const source='data:image/webp;base64,'+fs.readFileSync(`public/images/${name}.webp`).toString('base64');
  const data=await page.evaluate(async({source,width})=>{
   const image=new Image();image.src=source;await image.decode();
   const canvas=document.createElement('canvas');canvas.width=width;canvas.height=Math.round(image.naturalHeight*width/image.naturalWidth);
   canvas.getContext('2d').drawImage(image,0,0,canvas.width,canvas.height);
   return canvas.toDataURL('image/webp',.88).split(',')[1];
  },{source,width});
  fs.writeFileSync(`public/images/${name}-${width}.webp`,Buffer.from(data,'base64'));
 }
}finally{await browser.close()}
