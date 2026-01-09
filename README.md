### Prérequis

- Python 3.x **OU** Node.js **OU** un serveur web local

### Installation

1. **Clone le dépôt**
```bash
git clone https://github.com/feyyta/saturn-aka-luv.git
cd saturne-aka-luv
```

2. **Lance le serveur**

**Option 1: Avec Make (recommandé)**
```bash
make
```

**Option 2: Avec Python**
```bash
python3 -m http.server 8080
```

**Option 3: Avec Node.js**
```bash
npx http-server -p 8080
```

**Option 4: Avec VS Code**
- Installe l'extension "Live Server"
- Clic droit sur `index.html` → "Open with Live Server"

3. **Ouvre ton navigateur**

Va sur: **http://localhost:8080**

## 🎮 Contrôles

| Action | Desktop | Mobile |
|--------|---------|--------|
| **Rotation** | Clic gauche + glisser | 1 doigt |
| **Zoom** | Molette | Pinch (2 doigts) |
| **Rotation auto** | Activée par défaut | Activée par défaut |


## 🛠️ Technologies utilisées

- **Three.js** (r159) - Bibliothèque 3D WebGL
- **OrbitControls** - Contrôles de caméra interactifs
- **Canvas API 2D** - Génération de textures procédurales
- **ES6 Modules** - Import maps pour un code moderne


### Génération procédurale de textures

Les textures de Saturne et des anneaux sont **générées en temps réel** avec Canvas 2D:

**Planète:**
- Dégradé de couleurs beige → marron
- 300 bandes atmosphériques ondulées
- Texture 1024×512 pixels

**Anneaux:**
- Variations d'opacité pour créer des bandes
- Division de Cassini (espace sombre)
- Texture circulaire 1024×1024 pixels

### Désactiver la rotation automatique

Dans `js/main.js`:
```javascript
controls.autoRotate = false;  // Ligne 201
```

### Modifier la vitesse de rotation

Dans `js/main.js`:
```javascript
saturn.rotation.y += 0.005;  // Plus rapide (ligne 244)
```

## 🐛 Dépannage

### Écran noir

**Problème:** La page est noire, rien ne s'affiche

**Solutions:**
1. Ouvre la console (F12) pour voir les erreurs
2. Vérifie que le serveur est lancé (ne pas ouvrir avec `file://`)
3. Essaie de vider le cache (Ctrl+Shift+R)

### Erreur CORS

**Problème:** `Access to script blocked by CORS policy`

**Solution:** Tu DOIS utiliser un serveur local (Python, Node, etc.)

### Performance lente

**Problème:** Animations saccadées, FPS bas

**Solutions:**
1. Réduis la résolution des textures dans `main.js`:
   ```javascript
   planetCanvas.width = 512;   // Au lieu de 1024
   planetCanvas.height = 256;  // Au lieu de 512
   ```
2. Réduis les segments de la sphère:
   ```javascript
   new THREE.SphereGeometry(5, 32, 32)  // Au lieu de 64, 64
   ```
3. Désactive les ombres:
   ```javascript
   renderer.shadowMap.enabled = false;  // Ligne 36
   ```

## 💡 Idées d'améliorations

- [ ] Ajouter d'autres planètes (Jupiter, Mars, etc.)
- [ ] Lunes de Saturne (Titan, Enceladus)
- [ ] Textures réelles haute résolution depuis NASA
- [ ] Interface utilisateur (contrôle vitesse, lumières)
- [ ] Mode VR
- [ ] Informations astronomiques au survol
- [ ] Orbites des lunes
- [ ] Effets de post-processing (bloom, glow)

## Autre
- [Three.js](https://threejs.org/) - Bibliothèque 3D incroyable
- [Solar System Scope](https://www.solarsystemscope.com/) - Inspiration pour les textures
- [NASA](https://www.nasa.gov/) - Données astronomiques
- [Documentation Three.js](https://threejs.org/docs/)
- [Exemples Three.js](https://threejs.org/examples/)
- [WebGL Fundamentals](https://webglfundamentals.org/)
- [YOUTUBE]

---
