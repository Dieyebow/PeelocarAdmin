# 🧪 Guide de Test des Endpoints PeelocarAdmin

## 📋 Description

Ce fichier `test-endpoints.html` est un outil de test complet pour vérifier tous les endpoints de l'API PeelocarAdmin.

## 🚀 Comment utiliser

### Étape 1: Ouvrir le fichier
```bash
# Depuis le terminal
cd /home/user/PeelocarAdmin
firefox test-endpoints.html
# ou
chrome test-endpoints.html
# ou
xdg-open test-endpoints.html
```

### Étape 2: Se connecter
1. Cliquer sur le bouton "Se connecter avec Google"
2. Choisir le compte **dieyebow@gmail.com**
3. Autoriser l'application

### Étape 3: Lancer les tests
1. Une fois connecté, cliquer sur "🚀 Tester tous les endpoints"
2. Regarder les résultats en temps réel
3. Vérifier les réponses JSON de chaque endpoint

## 📊 Endpoints testés

Le script teste automatiquement les endpoints suivants:

### 🏫 Auto-écoles
- ✅ `GET /get/list/autoecole` - Liste des auto-écoles
- ✅ `GET /get/datas/autoecoles` - Données admin des auto-écoles
- ✅ `GET /get/numbers/autoecoles` - Nombre d'auto-écoles

### 👨‍🎓 Élèves
- ✅ `GET /get/list/eleves` - Liste des élèves
- ✅ `GET /get/numbers/eleves` - Nombre d'élèves

### ❓ Quiz
- ✅ `GET /get/numbers/quiz` - Nombre de quiz

### 📊 Statistiques
- ✅ `GET /get/list/kpis` - KPIs généraux
- ✅ `GET /get/list/user/pagination/limit` - Liste des utilisateurs

## 🎨 Fonctionnalités

### Interface visuelle
- ✅ Carte de résumé avec statistiques (Total, Succès, Erreurs)
- ✅ Code couleur pour chaque résultat:
  - 🟢 Vert = Succès
  - 🔴 Rouge = Erreur
  - 🔵 Bleu = En cours

### Informations détaillées
- Temps de réponse pour chaque requête
- Code HTTP de la réponse
- JSON complet de la réponse
- Messages d'erreur détaillés

### Token d'authentification
- Récupération automatique du token après connexion
- Stockage dans localStorage
- Envoi automatique dans les headers des requêtes

## 🔍 Diagnostic des problèmes

### Si les données n'apparaissent pas dans le dashboard:

1. **Vérifier le token**
   - Ouvrir la console du navigateur (F12)
   - Taper: `localStorage.getItem('token')`
   - Le token doit être présent

2. **Vérifier les endpoints**
   - Utiliser ce fichier de test
   - Noter quels endpoints retournent des erreurs

3. **Erreurs communes**
   - ❌ `401 Unauthorized` → Token invalide ou expiré
   - ❌ `403 Forbidden` → Pas les permissions nécessaires
   - ❌ `404 Not Found` → Endpoint n'existe pas
   - ❌ `500 Internal Server Error` → Problème côté serveur

## 📝 Exemple de résultat attendu

### Succès
```json
{
  "autoecoles": [
    {
      "_id": "123",
      "nomAutoecole": "Peelo Car",
      "nameGerant": "Mamadou Dieye",
      "email": "mamadou.dieye@mojay.pro"
    }
  ]
}
```

### Erreur
```json
{
  "error": "Token invalide",
  "message": "Veuillez vous reconnecter"
}
```

## 🛠️ Personnalisation

Pour tester d'autres endpoints, modifiez le tableau `endpoints` dans le code:

```javascript
{
    name: 'Nom de votre endpoint',
    method: 'GET', // ou POST, DELETE, etc.
    url: '/votre/endpoint',
    requiresAuth: true
}
```

## 📞 Support

Si vous rencontrez des problèmes:
1. Vérifiez la console JavaScript (F12)
2. Vérifiez l'onglet Network pour voir les requêtes
3. Vérifiez que le backend `https://autoecole.mojay.pro` est accessible

## ✅ Checklist de diagnostic

- [ ] Le fichier s'ouvre correctement
- [ ] La connexion Google fonctionne
- [ ] Le token est récupéré
- [ ] Les endpoints retournent des données
- [ ] Les données sont au bon format JSON
- [ ] Pas d'erreurs 401/403/404/500
