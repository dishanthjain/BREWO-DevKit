const {spawn,spawnSync}=require('node:child_process');
const {once}=require('node:events');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const net=require('node:net');
const wait=(ms)=>new Promise(r=>setTimeout(r,ms));
async function freePort(){
  const server=net.createServer();
  server.listen(0,'127.0.0.1');
  await once(server,'listening');
  const port=server.address().port;
  await new Promise(r=>server.close(r));
  return port;
}
async function run(){
  const exe=process.argv[2];
  if(!exe) throw Error('Executable path required');
  const port=await freePort();
  const profile=fs.mkdtempSync(path.join(os.tmpdir(),'brewo-package-test-'));
  // Local loopback debugging is enabled only for the ephemeral CI test process.
  const child=spawn(exe,['--user-data-dir='+profile,'--remote-debugging-port='+port,'--remote-debugging-address=127.0.0.1'],{stdio:['ignore','pipe','pipe'],env:process.env});
  let log='', failure=null, ws;
  child.stdout.on('data',d=>log+=d);
  child.stderr.on('data',d=>log+=d);
  child.on('error',e=>failure=e);
  try{
    const deadline=Date.now()+45000;
    let page;
    while(Date.now()<deadline){
      if(failure) throw failure;
      if(child.exitCode!==null) throw Error('App exited '+child.exitCode);
      try{
        const pages=await (await fetch('http://127.0.0.1:'+port+'/json/list',{signal:AbortSignal.timeout(2000)})).json();
        page=pages.find(p=>p.type==='page' && p.url.startsWith('file:') && p.webSocketDebuggerUrl);
        if(page) break;
      }catch{}
      await wait(500);
    }
    if(!page) throw Error('No packaged desktop window opened');
    ws=new WebSocket(page.webSocketDebuggerUrl);
    await new Promise((resolve,reject)=>{const t=setTimeout(()=>reject(Error('Debugger connection timeout')),5000);ws.addEventListener('open',()=>{clearTimeout(t);resolve()},{once:true});ws.addEventListener('error',e=>{clearTimeout(t);reject(Error('Debugger connection failed'))},{once:true})});
    let seq=0;
    function evaluate(expression){
      const id=++seq;
      return new Promise((resolve,reject)=>{
        const timer=setTimeout(()=>{ws.removeEventListener('message',onMessage);reject(Error('UI check timeout'))},15000);
        function onMessage(event){
          const m=JSON.parse(event.data);
          if(m.id!==id)return;
          clearTimeout(timer);ws.removeEventListener('message',onMessage);
          if(m.error || m.result?.exceptionDetails) reject(Error(JSON.stringify(m.error||m.result.exceptionDetails)));
          else resolve(m.result.result.value);
        }
        ws.addEventListener('message',onMessage);
        ws.send(JSON.stringify({id,method:'Runtime.evaluate',params:{expression,awaitPromise:true,returnByValue:true}}));
      });
    }
    // The initial file:// navigation can replace Chromium's execution context.
    // Retry only the read-only readiness probe, never the actual UI assertions.
    const readyDeadline=Date.now()+15000;
    let ready=false;
    while(Date.now()<readyDeadline){
      try{
        ready=await evaluate("Boolean(document.readyState === 'complete' && document.querySelector('#privacy-dialog')?.open && document.querySelectorAll('.tool-card').length >= 8)");
        if(ready)break;
      }catch(e){
        if(!/Execution context was destroyed|Cannot find context/.test(e.message))throw e;
      }
      await wait(250);
    }
    if(!ready)throw Error('Desktop UI did not become ready');
    await wait(300);
    const result=await evaluate(`(async()=>{
      const check=(x,m)=>{if(!x)throw Error(m)};
      const pause=()=>new Promise(r=>setTimeout(r,250));
      check(document.querySelector('#privacy-dialog').open,'first-run consent');
      document.querySelector('#decline-preferences').click();
      check(localStorage.getItem('devkit-privacy-choice')==='"decline"','privacy choice stored');
      document.querySelector('#main-nav button:nth-child(2)').click();
      check(document.querySelectorAll('.tool-card').length===43,'43 tools');
      [...document.querySelectorAll('.tool-card')].find(c=>c.textContent.includes('JSON Formatter')).click();
      await pause();
      check(document.querySelector('#run-tool').disabled,'processing consent');
      document.querySelector('#local-processing-consent').click();
      document.querySelector('#field-input').value='{"x":1}';
      document.querySelector('#run-tool').click();await pause();
      check(document.querySelector('#tool-output').textContent.includes('"x": 1'),'JSON formatted correctly');
      document.querySelector('#field-input').value='{invalid';
      document.querySelector('#run-tool').click();await pause();
      check(document.querySelector('#tool-output').classList.contains('error'),'invalid JSON handled');
      check(await window.devkit.copy('BREWO CI smoke')===true,'native clipboard bridge');
      return {title:document.title,tools:43,consent:true,json:true,clipboard:true};
    })()`);
    assert.equal(result.tools,43);
    console.log('PACKAGED APP SMOKE PASSED',JSON.stringify(result));
  }catch(e){console.error(log.slice(-12000));throw e}
  finally{
    if(ws)ws.close();
    if(child.pid && child.exitCode===null){
      if(process.platform==='win32')spawnSync('taskkill',['/PID',String(child.pid),'/T','/F'],{stdio:'ignore'});
      else child.kill('SIGTERM');
      await Promise.race([once(child,'exit').catch(()=>{}),wait(5000)]);
      if(child.exitCode===null)child.kill('SIGKILL');
    }
    try{fs.rmSync(profile,{recursive:true,force:true})}catch(e){console.warn('Temporary profile cleanup:',e.message)}
  }
}
run().catch(e=>{console.error(e);process.exitCode=1});
