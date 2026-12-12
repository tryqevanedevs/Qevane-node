import {readFile,writeFile,rename} from 'node:fs/promises';
export async function load(path,start){try{return JSON.parse(await readFile(path,'utf8'))}catch(e){if(e.code!=='ENOENT')throw e;return {next:start,lastHash:null}}}
export async function save(path,state){await writeFile(path+'.tmp',JSON.stringify(state)+'\n',{mode:0o600});await rename(path+'.tmp',path)}
export async function tick({api,checkpoint,confirmations=12,max=20,persist}){
 if(!Number.isSafeInteger(checkpoint.next)||checkpoint.next<0||!Number.isSafeInteger(confirmations)||confirmations<0||!Number.isInteger(max)||max<1||max>100)throw Error('Invalid checkpoint or limits');
 if(checkpoint.lastHash){const prior=await api.block(checkpoint.next-1);if(prior.hash!==checkpoint.lastHash||prior.chainId!==checkpoint.chainId)throw Error('Checkpoint fork detected')}
 const tip=await api.block('latest');let state=checkpoint;
 for(let i=0;i<max&&state.next<=tip.number-confirmations;i++){
 const result=await api.archive(state.next);const b=result.capsule.payload.block;if(b.number!==state.next||b.chainId!==tip.chainId||!/^0x[0-9a-f]{64}$/i.test(b.hash)||! /^[0-9a-f]{64}$/.test(result.objectId))throw Error('Invalid archive response');
 state={next:state.next+1,lastHash:b.hash,chainId:b.chainId,objectId:result.objectId};await persist(state)}
 return state;
}
export function client(url,token){const u=new URL(url);if(!['http:','https:'].includes(u.protocol)||u.username||u.password||u.search||u.hash||!token)throw Error('API and token required');const base=u.href.replace(/\/$/,'');
 async function req(path,method='GET'){const r=await fetch(base+path,{method,headers:{authorization:'Bearer '+token},signal:AbortSignal.timeout(20000)});if(!r.ok)throw Error('API status '+r.status);const j=await r.json();return j}
 return {block:async n=>(await req('/v1/blocks/'+n)).observation,archive:n=>req('/v1/capsules/'+n,'POST')}}
