const puppeteer = require('/Users/afzalsulemani/.npm/_npx/668c188756b835f3/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js');
(async()=>{const b=await puppeteer.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:'new'});
for (const theme of ['dark','light']) {
 const p=await b.newPage(); await p.setViewport({width:1300,height:1000});
 await p.evaluateOnNewDocument(t=>{localStorage.setItem('theme',t);localStorage.setItem('bg','grid')},theme);
 await p.goto('http://localhost:3004/blog?bg=grid',{waitUntil:'networkidle0'});
 await p.evaluate(t=>{document.documentElement.classList.toggle('dark',t==='dark')},theme);
 await new Promise(r=>setTimeout(r,1200));
 await p.hover('.writing-card'); await new Promise(r=>setTimeout(r,500));
 await p.screenshot({path:`${process.argv[2]}/wc-${theme}.png`});
 await p.close();}
await b.close();})();
