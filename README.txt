Cabinet Médical Du Parc — site prêt à déployer
===============================================

Fichiers clés :
- index.html : page d'accueil bilingue (FR/EN via i18n.js)
- styles.css, script.js, i18n.js, cookie.js : assets
- blog/ : index + posts FR et EN (post1.html, post1-en.html, ...)
- mentions-legales.html, confidentialite.html : templates à personnaliser
- assets/images/ : placeholders (logo, og-image, favicon, posts, team)

Étapes recommandées avant mise en production :
1) Remplacer 'YOUR_FORMSPREE_ID' dans index.html par votre ID Formspree (si vous utilisez Formspree).
   - Formspree permet d'envoyer les formulaires vers un email sans backend.
   - Vérifiez la politique de Formspree et leur lieu de stockage (RGPD).
2) Compléter les mentions légales (RPPS/Adeli, SIRET, hébergeur).
3) Adapter la Politique de confidentialité selon vos pratiques (durées, traitements, DPO).
4) Remplacer les images placeholders par vos visuels (équipe, cabinet).
5) Héberger (Netlify, Vercel, OVH, 1&1, etc.). Le site est statique — pas de backend nécessaire.
6) Pour la collecte de cookies analytiques (ex: Google Analytics), activez-les via la bannière cookies (cookie.js).
7) Ne pas collecter d'informations médicales sensibles via le formulaire. Préférer le téléphone pour ces échanges.

Notes légales :
- Ce dépôt contient des modèles et des suggestions. Ils ne remplacent pas un avis juridique professionnel.
- Vérifiez la conformité RGPD et la réglementation française relative aux données de santé avant mise en production.

Updates included:
- Completed 'mentions-legales.html' (template) and added English translations: 'mentions-legales-en.html' and 'confidentialite-en.html'.
- Added 'analytics.js' to load Google Analytics (GA4) only when the user accepts analytics cookies via the cookie banner. Replace G-XXXXXXXXXX with your GA Measurement ID.
