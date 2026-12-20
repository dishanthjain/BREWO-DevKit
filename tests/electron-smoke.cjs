const {app,BrowserWindow}=require('electron');
const assert=require('node:assert/strict');
const fs=require('node:fs');
let done=false;
const finish=(code)=>{if(!done){done=true;app.exit(code)}};
setTimeout(()=>{console.error('Desktop smoke test timed out');finish(1)},25000).unref();
app.on('browser-window-created',(_e,win)=>{
  const wc=win.webContents;
  wc.on('did-fail-load',(_e,code,message)=>{console.error('Load failed',code,message);finish(1)});
  wc.on('render-process-gone',(_e,details)=>{console.error('Renderer failed',details);finish(1)});
  wc.once('did-finish-load',async()=>{
    try{
      await new Promise(r=>setTimeout(r,1000));
      const result=await wc.executeJavaScript(`(async()=>{
        const pause=(ms=80)=>new Promise(r=>setTimeout(r,ms));
        const check=(x,m)=>{if(!x)throw Error(m)};
        check(document.querySelectorAll('.tool-card').length>=8,'homepage cards');
        check(typeof window.devkit.copy==='function','desktop bridge');
        const home=await window.devkit.copy('devkit smoke');
        check(home===true,'clipboard bridge');
        document.querySelector('#main-nav button:nth-child(2)').click();
        check(document.querySelectorAll('.tool-card').length===43,'all tools list');
        const cards=[...document.querySelectorAll('.tool-card')];
        cards.find(c=>c.textContent.includes('JSON Formatter')).click();await pause();
        document.querySelector('#field-input').value='{"x":1}';document.querySelector('#run-tool').click();await pause();
        check(document.querySelector('#tool-output').textContent.includes('"x": 1'),'JSON execution');
        document.querySelector('#field-input').value='{bad';document.querySelector('#run-tool').click();await pause();
        check(document.querySelector('#tool-output').classList.contains('error'),'invalid JSON');
        document.querySelector('#tool-favorite').click();document.querySelector('#main-nav button:nth-child(3)').click();
        check(document.querySelectorAll('.tool-card').length===1,'favorite saved');
        document.querySelector('#search-trigger').click();document.querySelector('#global-search').value='regex';document.querySelector('#global-search').dispatchEvent(new Event('input'));document.querySelector('.search-result').click();await pause(500);
        check(document.querySelector('#tool-output').textContent.includes('"count": 2'),'regex worker output');
        document.querySelector('#theme-top').click();check(document.documentElement.classList.contains('light'),'theme');
        document.querySelector('#theme-top').click();document.querySelector('#main-nav button:first-child').click();await pause();
        return {ok:true,title:document.title,cards:document.querySelectorAll('.tool-card').length};
      })()`,true);
      assert.equal(result.ok,true);console.log('Desktop smoke passed:',result);
      if(process.env.DEVKIT_SCREENSHOT){const image=await wc.capturePage();fs.writeFileSync(process.env.DEVKIT_SCREENSHOT,image.toPNG())}
      finish(0)
    }catch(e){console.error(e);finish(1)}
  })
});
require('../main.cjs');
