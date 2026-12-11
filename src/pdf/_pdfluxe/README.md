<p align="center">
  <img src="assets/banner.png" alt="pdf-luxe : des PDF au rendu d'édition haut de gamme" width="100%">
</p>

<p align="center">
  <b>Un skill pour Claude qui transforme n'importe quel contenu en PDF élégant,<br>comme sorti d'une maison d'édition.</b>
</p>

<p align="center">
  <img alt="Licence MIT" src="https://img.shields.io/badge/licence-MIT-2F5BFF?style=flat-square">
  <img alt="Skill Claude" src="https://img.shields.io/badge/Claude-skill-060A14?style=flat-square">
  <img alt="Format A4" src="https://img.shields.io/badge/format-A4-8E9AB2?style=flat-square">
</p>

---

## ✦ Ce que fait pdf-luxe

Tu demandes à Claude « fais-moi une fiche mémo », « un guide », « un dossier à imprimer ». Avec ce skill, il ne produit plus un document fade : il compose un **PDF au style éditorial haut de gamme**, vérifie qu'aucune page ne déborde, regarde le rendu page par page, puis te le livre.

- **Une direction artistique complète** : fond ivoire, accents or, titres Cormorant Garamond, texte Inter, double cadre fin, petites capitales espacées.
- **Des composants prêts** : en-tête, sections numérotées, tableaux à filets fins, cartes, pastilles de statut, citations.
- **Zéro dépendance en ligne pour les polices** : elles s'installent en local avec npm.
- **Un contrôle qualité intégré** : détection automatique des débordements et aperçu PNG de chaque page.
- **Adaptable** : donne ta charte (couleurs, polices), elle remplace le style par défaut.

## ✦ Aperçu

Un carnet de marque de deux pages, pour un studio fictif, entièrement généré avec pdf-luxe :

<p align="center">
  <img src="examples/page-1.png" alt="Exemple, page 1" width="49%">
  <img src="examples/page-2.png" alt="Exemple, page 2" width="49%">
</p>

## ✦ Installation

**Télécharger** : bouton vert **Code → Download ZIP**, ou :

```bash
git clone https://github.com/horizonchapter/pdf-luxe.git
```

**Claude Code** (pour tous tes projets) :

```bash
cp -r pdf-luxe/skills/pdf-luxe ~/.claude/skills/
```

ou avec la CLI skills :

```bash
npx skills add horizonchapter/pdf-luxe
```

**Claude (app et web)** : importe le fichier [`pdf-luxe.zip`](pdf-luxe.zip) dans les réglages des skills de Claude.

**Prérequis pour le rendu** (si Claude n'a pas déjà ces outils) :

```bash
pip install playwright && playwright install chromium
npm i @fontsource/cormorant-garamond @fontsource/inter
```

## ✦ Utilisation

Il suffit de demander, le skill se déclenche tout seul :

> « Fais-moi une fiche mémo de 2 pages sur ma méthode de travail, style luxueux. »
>
> « Transforme ce compte rendu en PDF élégant à imprimer. »
>
> « Un guide d'onboarding en PDF premium, avec ma charte : bleu nuit et cuivre. »

Ou à la main :

```bash
cd skills/pdf-luxe
python3 render.py template.html mon-document.pdf
```

## ✦ Le style

| Rôle | Valeur |
|---|---|
| Fond | Ivoire `#F6F1E7` |
| Encre | `#17150F` |
| Accent | Or `#A8834A` |
| Secondaire | Gris chaud `#6E665A` |
| Filets | `#D9CDB6` |
| Titres | Cormorant Garamond 600 / 700, italique 500 |
| Texte | Inter 400 / 500 / 600 |

## ✦ Comment ça marche

1. **Contenu d'abord** : Claude rassemble et coupe le contenu avant tout design.
2. **Composition** : il part de `template.html` et des composants du style.
3. **Rendu** : `render.py` produit le PDF A4 avec Playwright.
4. **Contrôle** : débordements détectés, polices vérifiées, chaque page regardée en aperçu.
5. **Livraison** : seulement quand tout est propre.

## ✦ Structure

```
pdf-luxe/
├── skills/pdf-luxe/
│   ├── SKILL.md        instructions lues par Claude
│   ├── template.html   modèle avec tous les composants
│   └── render.py       rendu PDF + contrôle des débordements + aperçus
├── examples/           PDF et aperçus d'exemple
├── assets/             bannière
└── pdf-luxe.zip        version prête à importer dans Claude
```

## ✦ Licence

[MIT](LICENSE). Libre d'utilisation, de modification et de partage. Polices : Cormorant Garamond et Inter, sous licence SIL Open Font License.
