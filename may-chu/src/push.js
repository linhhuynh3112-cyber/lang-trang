// Web Push by the book (RFC 8291, 8188, 8292) with nothing but WebCrypto.
const text=new TextEncoder(),EC={name:'ECDH',namedCurve:'P-256'},ES={name:'ECDSA',namedCurve:'P-256'};
export const to64=b=>btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
export const from64=t=>Uint8Array.from(atob(t.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
const join=(...parts)=>{const all=new Uint8Array(parts.reduce((n,p)=>n+p.length,0));let at=0;for(const p of parts){all.set(p,at);at+=p.length;}return all;};
async function hkdf(salt,secret,info,size){
 const key=await crypto.subtle.importKey('raw',secret,'HKDF',false,['deriveBits']);
 return new Uint8Array(await crypto.subtle.deriveBits({name:'HKDF',hash:'SHA-256',salt,info},key,size*8));
}
export async function newKeys(){
 const pair=await crypto.subtle.generateKey(ES,true,['sign','verify']);
 return {pub:to64(await crypto.subtle.exportKey('raw',pair.publicKey)),key:JSON.stringify(await crypto.subtle.exportKey('jwk',pair.privateKey))};
}
// pair and salt are only passed by the test that replays the RFC's own example.
export async function seal(message,{p256dh,auth},pair,salt=crypto.getRandomValues(new Uint8Array(16))){
 pair??=await crypto.subtle.generateKey(EC,true,['deriveBits']);
 const theirs=from64(p256dh),ours=new Uint8Array(await crypto.subtle.exportKey('raw',pair.publicKey));
 const shared=new Uint8Array(await crypto.subtle.deriveBits({name:'ECDH',public:await crypto.subtle.importKey('raw',theirs,EC,false,[])},pair.privateKey,256));
 const ikm=await hkdf(from64(auth),shared,join(text.encode('WebPush: info\0'),theirs,ours),32);
 const key=await hkdf(salt,ikm,text.encode('Content-Encoding: aes128gcm\0'),16),nonce=await hkdf(salt,ikm,text.encode('Content-Encoding: nonce\0'),12);
 const aes=await crypto.subtle.importKey('raw',key,'AES-GCM',false,['encrypt']);
 const body=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv:nonce},aes,join(text.encode(message),new Uint8Array([2]))));
 return join(salt,new Uint8Array([0,0,16,0,65]),ours,body);
}
export async function pass(endpoint,keys,contact,now=Date.now()){
 const part=o=>to64(text.encode(JSON.stringify(o)));
 const head=part({typ:'JWT',alg:'ES256'})+'.'+part({aud:new URL(endpoint).origin,exp:Math.floor(now/1000)+12*3600,sub:contact});
 const key=await crypto.subtle.importKey('jwk',JSON.parse(keys.key),ES,false,['sign']);
 return 'vapid t='+head+'.'+to64(await crypto.subtle.sign({name:'ECDSA',hash:'SHA-256'},key,text.encode(head)))+', k='+keys.pub;
}
export async function knock(sub,kind,keys,contact){
 return fetch(sub.endpoint,{method:'POST',body:await seal(JSON.stringify({k:kind}),sub),headers:{
  authorization:await pass(sub.endpoint,keys,contact),'content-encoding':'aes128gcm','content-type':'application/octet-stream',ttl:'14400',urgency:'normal'}});
}
