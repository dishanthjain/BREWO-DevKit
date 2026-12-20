import {regexMatches} from './tools.mjs';
self.onmessage=({data})=>{try{self.postMessage({result:regexMatches(data)})}catch(e){self.postMessage({error:e.message||'Invalid regex.'})}};
