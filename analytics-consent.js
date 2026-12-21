(()=>{
'use strict';
if(window.top!==window.self||location.hostname!=='jaimesureda.com'||document.getElementById('js-consent'))return;
const id='G-9YJS2E9CFT', key='js_consent_v1', en=document.documentElement.lang.startsWith('en')||location.pathname.endsWith('/tour.html'), ttl=15552000;
// This per-origin preference is independent of analytics consent.
const exclusionKey='js_ga_excluded_v1';
function excluded(){
 try{return localStorage.getItem(exclusionKey)==='1'}catch{return true}
}
const panel=document.createElement('aside');
panel.id='js-consent';
panel.setAttribute('aria-label',en?'Cookie settings':'Preferencias de cookies');
panel.style.cssText='position:fixed;bottom:12px;left:12px;z-index:2147483646;max-width:min(420px,calc(100vw - 24px));font:15px/1.45 system-ui;text-align:left;color:#18342e;letter-spacing:normal;text-transform:none';
const box=document.createElement('div');
box.style.cssText='background:#fffdf7;border:1px solid #ccc9bc;border-radius:12px;padding:18px;box-shadow:0 6px 26px #0002;max-height:70vh;overflow:auto';
box.innerHTML=en?'<strong>Analytics cookies</strong><p style="font:inherit;color:inherit;margin:10px 0">With your permission, Jaime Sureda uses Google Analytics to measure visits and clicks on contact links and the 3D tour. No advertising. Change your choice anytime under Cookies.</p><a style="color:inherit;text-decoration:underline" href="/en/cookie-policy/">Cookie policy</a>':'<strong>Cookies de análisis</strong><p style="font:inherit;color:inherit;margin:10px 0">Con tu permiso, Jaime Sureda utiliza Google Analytics para medir visitas y clics en enlaces de contacto y en el recorrido 3D. Sin publicidad. Puedes cambiar tu elección en Cookies.</p><a style="color:inherit;text-decoration:underline" href="/politica-cookies/">Política de cookies</a>';
const row=document.createElement('div');row.style.cssText='display:flex;gap:10px;margin-top:14px';box.append(row);
function button(parent,label,fn){
 const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=fn;
 b.style.cssText='font:500 14px system-ui;background:#213e37;color:white;padding:11px 14px;border:0;border-radius:6px;cursor:pointer;flex:1;letter-spacing:normal;text-transform:none';parent.append(b);return b;
}
const open=button(panel,en?'Cookie settings':'Configurar cookies',()=>{display(true);reject.focus()});
const reject=button(row,en?'Reject':'Rechazar',()=>choose(false));
button(row,en?'Accept':'Aceptar',()=>choose(true));
const notice=document.createElement('a');
notice.href='/excluir-visitas/';
notice.textContent=en?'Analytics disabled for this browser':'Navegador excluido de Analytics';
notice.style.cssText='display:block;text-align:center;font-size:13px;color:inherit;margin:6px auto';
panel.append(box);document.body.append(panel);
function display(show){
 panel.dataset.show=String(show);
 panel.style.position=show?'fixed':'static';
 panel.style.margin=show?'0':'12px auto';
 open.style.margin='0 auto';
 if(!show&&document.querySelector('footer'))document.querySelector('footer').before(panel);
 if(show)document.body.append(panel);
 box.style.display=show?'block':'none';open.style.display=show?'none':'block'}
function read(){try{const [state,end]=localStorage.getItem(key).split('|');return Number(end)>Date.now()&&['yes','no'].includes(state)?state:null}catch{return null}}
let active=false;
function stop(){
 window['ga-disable-'+id]=true;
 for(const name of document.cookie.split(';').map(c=>c.trim().split('=')[0]).filter(n=>n==='_ga'||n==='_ga_'+id.slice(2)))for(const d of ['','; Domain=jaimesureda.com'])document.cookie=name+'=; Max-Age=0; Path=/'+d;
 if(active)location.reload();
}
function choose(yes){
 try{localStorage.setItem(key,(yes?'yes':'no')+'|'+(Date.now()+ttl*1000))}catch{}
 display(false);if(yes)start();else stop()
}
function start(){
 if(excluded()){stop();return}
 if(active)return;active=true;window['ga-disable-'+id]=false;
 window.dataLayer=window.dataLayer||[];
 function tag(){window.dataLayer.push(arguments)}
 tag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
 tag('js',new Date());
 let ref='';try{ref=new URL(document.referrer).origin}catch{}
 const url=new URL(location.origin+location.pathname);
 for(const k of ['utm_source','utm_medium','utm_campaign']){let v=new URLSearchParams(location.search).get(k);if(v&&/^[a-zA-Z0-9_-]{1,60}$/.test(v))url.searchParams.set(k,v)}
 tag('config',id,{allow_google_signals:false,allow_ad_personalization_signals:false,cookie_expires:ttl,cookie_update:false,page_location:url.href,page_referrer:ref});
 const script=document.createElement('script');script.async=true;script.src='https://www.googletagmanager.com/gtag/js?id='+id;document.head.append(script);
 document.addEventListener('click',e=>{
 if(excluded()||window['ga-disable-'+id])return;
 const a=e.target.closest('a[href]');if(!a)return;
 const event=a.hostname==='wa.me'||a.hostname==='api.whatsapp.com'?'whatsapp_click':a.protocol==='mailto:'?'email_click':a.protocol==='tel:'?'phone_click':/\/(visita|tour)\.html$/.test(a.pathname)?'tour_3d_click':'';
 if(event)tag('event',event,{send_to:id});
 },true);
}
function sync(){
 const blocked=excluded();
 if(blocked)panel.prepend(notice);else notice.remove();
 const s=read();
 display(!s&&!blocked);
 if(!blocked&&s==='yes')start();else stop();
}
window.addEventListener('storage',e=>{if(e.key===key||e.key===exclusionKey||!e.key)sync()});
window.addEventListener('pageshow',e=>{if(e.persisted)sync()});sync();
})();