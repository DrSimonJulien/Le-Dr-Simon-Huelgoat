// Year
document.getElementById('year').textContent = new Date().getFullYear();

// Simple form validation + status (Formspree handles sending)
const form = document.getElementById('contact-form');
const statusEl = document.getElementById('form-status');
function validate(fd){ const name=fd.get('name')?.trim(); const email=fd.get('email')?.trim(); const message=fd.get('message')?.trim(); if(!name||!email||!message) return i18n.current==='fr'?'Veuillez remplir les champs obligatoires.':'Please complete the required fields.'; const emailOK=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email); if(!emailOK) return i18n.current==='fr'?'Veuillez saisir un email valide.':'Please enter a valid email.'; return null; }
if(form){ form.addEventListener('submit', async (e)=>{ statusEl.textContent=''; const data=new FormData(form); const error=validate(data); if(error){ e.preventDefault(); statusEl.textContent=error; statusEl.style.color='#b91c1c'; return; } // Allow default submission to Formspree; show friendly message via JS after small delay
  statusEl.style.color='#0b1220'; statusEl.textContent = i18n.current==='fr' ? 'Envoi en cours…' : 'Sending…'; setTimeout(()=>{ statusEl.textContent = i18n.current==='fr' ? 'Merci — votre message a été envoyé.' : 'Thank you — your message has been sent.'; statusEl.style.color='#166534'; form.reset(); }, 900); }); }

// Language switch handled in i18n.js (buttons present)
document.addEventListener('DOMContentLoaded', ()=>{
  document.querySelectorAll('.lang-btn').forEach(b=>{
    b.addEventListener('click', ()=> i18n.apply(b.getAttribute('data-lang')));
  });
  i18n.apply('fr');
});
