# Checklist finale de mise en production

Avant le déploiement final, vérifie les points suivants :

- [ ] Variables d'environnement configurées (`MONGO_URI`, `SESSION_SECRET`, `NODE_ENV=production`, `APP_URL`, `COOKIE_SECURE=true`)
- [ ] MongoDB Atlas prêt et utilisateur créé
- [ ] IP whitelist configurée pour la plateforme (ne pas laisser `0.0.0.0/0` en production)
- [ ] `trust proxy` activé en production (présent dans `src/config/production.js`)
- [ ] CSRF actif en production (l'app désactive CSRF uniquement en `NODE_ENV=test`)
- [ ] HTTPS activé (Render/Railway fournissent TLS par défaut)
- [ ] `SESSION_SECRET` long et stocké dans les variables d'environnement
- [ ] Tests unitaires et d'intégration exécutés localement (coverage acceptable)
- [ ] Route `/api-docs` accessible et documentée
- [ ] Logs et monitoring configurés (Sentry/Datadog optionnel)
- [ ] Backup et plan de rollback défini
- [ ] Documentation de déploiement stockée dans `docs/DEPLOYMENT.md`

Procédure post-déploiement rapide :
1. Vérifier que l'app répond (`/`)
2. Vérifier état des logs pour erreurs critiques
3. Tester `register` et `login` puis créer un `catway` et une `reservation`
4. Vérifier `/api-docs` pour cohérence des schémas

Bonne mise en production !
