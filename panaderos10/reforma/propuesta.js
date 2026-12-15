(() => {
  const section = document.querySelector('#reforma');
  const dialog = document.querySelector('#pan-dialog');
  if (!section || !dialog || !dialog.showModal) return;
  const en = document.documentElement.lang === 'en';
  const language = document.querySelector('a.language');
  if (language) {
    if (location.protocol === 'file:') language.href = en ? '../../panaderos10/index.html' : '../en/panaderos10/index.html';
    language.addEventListener('click', () => {
      const bounds = section.getBoundingClientRect();
      language.hash = bounds.top < innerHeight / 2 && bounds.bottom > innerHeight / 2 ? 'reforma' : '';
    });
  }
  const rooms = en ? ['Living room','Breakfast bar','Kitchen','Bedroom','Bathroom','Entrance','Balcony','Overview']
                   : ['Salón','Barra','Cocina','Dormitorio','Baño','Entrada','Balcón','Vista general'];
  const ids = [0,1,2,7,8,5,6,3];
  const preview = section.querySelector('.pan-preview');
  const image = preview.querySelector('img');
  const base = new URL('.',preview.href);
  const title = dialog.querySelector('strong');
  const stage = dialog.querySelector('.pan-stage');
  const zoom = dialog.querySelector('.pan-zoom');
  const concept = en ? 'Renovation concept' : 'Propuesta de reforma';
  let index = 0;
  function show(change) {
    index = (index + change + ids.length) % ids.length;
    const url = new URL('vista-' + ids[index] + '.jpg',base);
    image.src = preview.href = url.href;
    image.alt = concept + ' · ' + rooms[index];
    section.querySelector('.pan-room').textContent = rooms[index];
    section.querySelector('.pan-count').textContent = '0'+(index+1)+' / 08';
  }
  section.querySelectorAll('[data-step]').forEach(b => b.onclick = () => show(Number(b.dataset.step)));
  section.querySelector('.pan-views').addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault(); show(e.key === 'ArrowLeft' ? -1 : 1);
    }
  });
  let firstTouch;
  preview.addEventListener('touchstart', e => {firstTouch = e.touches.length===1 ? e.touches[0] : null}, {passive:true});
  preview.addEventListener('touchend', e => {
    if(!firstTouch)return;
    const dx=e.changedTouches[0].clientX-firstTouch.clientX, dy=e.changedTouches[0].clientY-firstTouch.clientY;
    if(Math.abs(dx)>50 && Math.abs(dx)>Math.abs(dy)*1.5)show(dx<0?1:-1);
    firstTouch=null;
  },{passive:true});
  section.querySelectorAll('[data-pan]').forEach(a => a.addEventListener('click', e => {
    if(e.ctrlKey||e.shiftKey||e.metaKey||e.altKey||e.button!==0)return;
    e.preventDefault();
    const model = a.dataset.pan === '3d';
    title.textContent = concept+' · '+(a===preview ? rooms[index] : a.textContent.trim());
    zoom.hidden=model;
    if(model){
      const loading=document.createElement('p');
      loading.textContent=en?'Loading the 3D model…':'Cargando la maqueta 3D…';
      const frame=document.createElement('iframe');
      frame.title=title.textContent;
      frame.allowFullscreen=true;
      frame.src=a.href;
      stage.replaceChildren(loading,frame);
      frame.style.visibility='hidden';
      frame.onload=()=>{loading.remove();frame.style.visibility='visible'};
    }else{
      const pic = new Image();
      pic.alt=title.textContent;pic.src=a.href;
      stage.replaceChildren(pic);
      function setZoom(on){
        zoom.setAttribute('aria-pressed',String(on));
        zoom.textContent=on?'−':'+';
        zoom.setAttribute('aria-label',on?(en?'Zoom out':'Reducir'):(en?'Zoom in':'Ampliar'));
        pic.classList.toggle('enlarged',on);
        stage.scrollTo((stage.scrollWidth-stage.clientWidth)/2,(stage.scrollHeight-stage.clientHeight)/2);
      }
      pic.onclick=zoom.onclick=()=>setZoom(!pic.classList.contains('enlarged'));
      setZoom(false);
    }
    dialog.showModal();
  }));
  dialog.querySelector('.pan-close').onclick=()=>dialog.close();
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
  dialog.addEventListener('close',()=>{stage.replaceChildren();zoom.onclick=null});
  window.addEventListener('message',e=>{
    if(e.source===stage.querySelector('iframe')?.contentWindow && e.data==='pan-close')dialog.close();
  });
})();
