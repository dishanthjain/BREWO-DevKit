// Captures the actual desktop renderer using only sample input and a temporary profile.
const {app, screen} = require('electron');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(),'brewo-docs-'));
app.setPath('userData',tmp);
const output = path.join(__dirname,'..','docs','images');
fs.mkdirSync(output,{recursive:true});
const delay=ms=>new Promise(r=>setTimeout(r,ms));
let finished=false;
function exit(code){if(finished)return;finished=true;app.exit(code)}
setTimeout(()=>exit(1),30000).unref();
app.on('browser-window-created',(_event,win)=>{
  win.webContents.once('did-finish-load',async()=>{
    try{
      await delay(500);
      const size=screen.getPrimaryDisplay().workAreaSize;
      console.log('Display:',size);
      win.setBounds({x:0,y:0,width:Math.min(1440,size.width),height:Math.min(920,size.height)});
      // Headless systems sometimes have a low resolution. Fit the full desktop workspace when possible.
      if(size.width<1100)win.webContents.setZoomFactor(Math.max(.7,size.width/1200));
      const wc=win.webContents;
      const action=js=>wc.executeJavaScript(js,true);
      async function capture(file){await delay(250);const pic=await wc.capturePage();fs.writeFileSync(path.join(output,file),pic.toPNG());console.log(file,pic.getSize());}
      await capture('privacy-consent.png');
      await action("document.querySelector('#decline-preferences').click()");
      await capture('overview.png');
      await action("document.querySelector('#main-nav button:nth-child(2)').click()");
      await capture('all-tools.png');
      await action("[...document.querySelectorAll('.tool-card')].find(c=>c.textContent.includes('JSON Formatter')).click()");
      await action("document.querySelector('#local-processing-consent').click();document.querySelector('#run-tool').click()");
      await delay(300);
      await capture('json-formatter.png');
      await action("document.querySelector('#search-trigger').click();document.querySelector('#global-search').value='regex';document.querySelector('#global-search').dispatchEvent(new Event('input'))");
      await capture('quick-search.png');
      await action("document.querySelector('.search-result').click();document.querySelector('#local-processing-consent').click();document.querySelector('#run-tool').click()");
      await delay(500);
      await capture('regex-tester.png');
      await action("document.querySelector('#theme-top').click();document.querySelector('#main-nav button:first-child').click()");
      await capture('light-mode.png');
      await action("document.querySelector('[data-legal=privacy]').click()");
      await capture('privacy-policy.png');
      exit(0);
    }catch(error){console.error(error);exit(1)}
  })
});
require('../main.cjs');
