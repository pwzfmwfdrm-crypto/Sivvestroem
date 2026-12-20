# Siwweström

Das Kartenspiel aus Ulmen in der Eifel zum Online-Spielen mit Freunden. Einer eröffnet einen Tisch, die anderen treten mit dem 4-stelligen Code bei. Kein Konto nötig.

- `index.html`: das Spiel
- `config.js`: Firebase-Konfiguration (öffentlich)
- `database.rules.json`: Regeln für die Firebase Realtime Database
- `firebase-app.js`, `firebase-database.js`: Firebase JS SDK 13.4.0 (unverändert, nur der Importpfad zeigt lokal)

## Adressen

- https://sivvestroem.web.app (Firebase Hosting, wird bei jedem Push auf `main` per GitHub Action `.github/workflows/firebase-hosting.yml` veröffentlicht; braucht das Secret `FIREBASE_SERVICE_ACCOUNT`)
- https://pwzfmwfdrm-crypto.github.io/Sivvestroem/ (GitHub Pages, bleibt für alte Links bestehen)
