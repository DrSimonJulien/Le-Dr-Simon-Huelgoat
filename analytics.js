// analytics.js - loads Google Analytics (GTag) only if user accepted analytics cookies
(function(){
  const consent = JSON.parse(localStorage.getItem('cookieConsent') || "null");
  const analyticsEnabled = consent && consent.analytics;
  const GA_MEASUREMENT_ID = 'G-XXXXXXXXXX'; // REPLACE with your Measurement ID (GA4)
  if(!analyticsEnabled) return;
  // load gtag
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', GA_MEASUREMENT_ID);
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_MEASUREMENT_ID;
  document.head.appendChild(s);
})();