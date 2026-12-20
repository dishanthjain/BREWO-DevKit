const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const {spawnSync}=require('node:child_process');
const [version,target]=process.argv.slice(2);
const assets=require('./assets.json')[version]?.[target];
if (!assets?.length) throw Error('Unknown release or platform');
fs.mkdirSync('verified-downloads',{recursive:true});
for(const asset of assets){
  const file=path.join('verified-downloads',asset.name);
  if(version==='v1.0.2' && !fs.existsSync(file)) throw Error('Candidate CI artifact missing: '+asset.name);
  if(version==='v1.0.1'){
  const fd=fs.openSync(file,'w');
  try{
    const result=spawnSync('gh',['api','--method','GET','repos/'+process.env.GITHUB_REPOSITORY+'/releases/assets/'+asset.id,'-H','Accept: application/octet-stream'],{stdio:['ignore',fd,'inherit']});
    if(result.error || result.status!==0) throw result.error || Error('GitHub asset download failed');
  }finally{fs.closeSync(fd)}
  }
  const actual=crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
  if (actual!==asset.sha256) throw Error('Checksum mismatch: '+asset.name+' '+actual);
  console.log('Verified downloaded bytes:',asset.name,actual);
}
