const i18n = {
  current: 'fr',
  dict: {
    fr: {
      services: 'Services', blog:'Blog', about:'À propos', contact:'Contact',
      hero_title:'Un accompagnement médical sérieux et bienveillant',
      hero_sub:'Soins de médecine générale, prévention et suivi personnalisé pour toute la famille.',
      cta_appointment:'Prendre rendez‑vous (par téléphone)', cta_blog:'Lire le blog',
      s1_title:'Consultations adultes & enfants', s1_text:'Examens, diagnostics et prise en charge globale, avec écoute et clarté.',
      s2_title:'Prévention & vaccinations', s2_text:'Bilans de santé, conseils préventifs et vaccinations selon les recommandations.',
      s3_title:'Suivi chronique', s3_text:'Suivi des maladies chroniques, coordination avec les spécialistes et ajustement des traitements.',
      blog_intro:'Articles courts et fiables pour vous informer sur la santé au quotidien.',
      about_text:'Le Cabinet Médical Du Parc accueille patients de tous âges. Nous pratiquons une médecine de proximité basée sur l’écoute, la rigueur scientifique et la prévention.',
      badge1:'Médecins diplômés', badge2:'Prise en charge personnalisée', badge3:'Respect de la confidentialité',
      form_name:'Nom / Name', form_email:'Email', form_phone:'Téléphone / Phone', form_message:'Message / motif', send:'Envoyer / Send',
      appointment_notice:'Prise de rendez‑vous uniquement par téléphone / Appointments by phone only :',
      address_label:'Adresse :', hours_label:'Horaires :', phone_label:'Tél :',
      consent_text:'J\'accepte la Politique de confidentialité et comprends que ce formulaire ne doit pas contenir d\'informations médicales sensibles.',
      legal:'Mentions légales', privacy:'Confidentialité'
    },
    en: {
      services:'Services', blog:'Blog', about:'About', contact:'Contact',
      hero_title:'Serious, caring primary medical care',
      hero_sub:'General practice, prevention and personalized follow-up for the whole family.',
      cta_appointment:'Book an appointment (by phone)', cta_blog:'Read the blog',
      s1_title:'Adult & child consultations', s1_text:'Examinations, diagnosis and comprehensive care with attentive communication.',
      s2_title:'Prevention & vaccinations', s2_text:'Health checks, preventive advice and vaccinations according to guidelines.',
      s3_title:'Chronic care', s3_text:'Follow-up for chronic conditions, coordination with specialists and treatment adjustments.',
      blog_intro:'Short, reliable articles to inform you about everyday health.',
      about_text:'Cabinet Médical Du Parc welcomes patients of all ages. We practice local medicine founded on listening, scientific rigor and prevention.',
      badge1:'Qualified physicians', badge2:'Personalized care', badge3:'Confidentiality respected',
      form_name:'Name', form_email:'Email', form_phone:'Phone', form_message:'Message / reason', send:'Send',
      appointment_notice:'Appointments by phone only :', address_label:'Address:', hours_label:'Opening hours:', phone_label:'Phone:',
      consent_text:'I accept the Privacy Policy and understand that this form must not contain sensitive medical information.',
      legal:'Legal notice', privacy:'Privacy'
    }
  },
  apply(lang){ this.current=lang; document.querySelectorAll('[data-i18n]').forEach(el=>{ const k=el.getAttribute('data-i18n'); if(k && this.dict[lang] && this.dict[lang][k]) el.textContent=this.dict[lang][k]; }); document.querySelectorAll('.lang-btn').forEach(b=>b.setAttribute('aria-pressed', b.getAttribute('data-lang')===lang)); }
};
window.i18n = i18n;
