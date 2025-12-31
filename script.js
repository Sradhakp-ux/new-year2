// Page interactions for Happy New Year page
(function(){
  const openBtn = document.getElementById('openBtn');
  const overlay = document.getElementById('overlay');
  const closeBtn = document.getElementById('closeBtn');

  if(openBtn && overlay){
    openBtn.addEventListener('click', ()=>{
      overlay.classList.add('open');
      overlay.setAttribute('aria-hidden','false');
    });
  }

  if(closeBtn && overlay){
    closeBtn.addEventListener('click', ()=>{
      overlay.classList.remove('open');
      overlay.setAttribute('aria-hidden','true');
    });
  }

  // allow closing overlay with ESC
  document.addEventListener('keydown', e=>{
    if(e.key === 'Escape' && overlay){
      overlay.classList.remove('open');
      overlay.setAttribute('aria-hidden','true');
    }
  });

  // small helper (optional) for any legacy bits: toggle visibility on an element with id 'message'
  window.showMessage = function(){
    const msg = document.getElementById('message');
    if(!msg) return;
    if(msg.classList.contains('hidden')){
      msg.classList.remove('hidden');
      msg.style.display = 'block';
    } else {
      msg.classList.add('hidden');
      msg.style.display = 'none';
    }
  };
})();
