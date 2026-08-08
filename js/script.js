document.addEventListener('DOMContentLoaded',function(){
  const toggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('nav');
  if(toggle){
    toggle.addEventListener('click',()=>{
      if(getComputedStyle(nav).display==='none') nav.style.display='flex';
      else nav.style.display='none';
    });
  }

  const form = document.getElementById('contact-form');
  if(form){
    form.addEventListener('submit',function(e){
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();
      const status = document.getElementById('form-status');
      if(!name||!email||!message){
        status.style.color='crimson';
        status.textContent='Please complete all fields.';
        return;
      }
      status.style.color='green';
      status.textContent='Thanks! Your message was received (demo only).';
      form.reset();
    });
  }
});
