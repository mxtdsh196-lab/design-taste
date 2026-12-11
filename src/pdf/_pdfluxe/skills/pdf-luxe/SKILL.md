---
name: pdf-luxe
description: Crée des PDF au rendu luxueux (fiches mémo, guides, dossiers, présentations imprimables) en HTML/CSS rendu avec Playwright. À utiliser dès qu'on demande un PDF beau, premium ou élégant.
---

# PDF luxe

Objectif : un PDF qui a l'air imprimé par une maison d'édition haut de gamme, pas un document Word. On écrit le contenu d'abord, le design ensuite.

Fichiers fournis avec ce skill :
- `template.html` : modèle d'une page avec tous les composants (en-tête, sections, tableau, cartes, pastilles, citation). Pars de lui.
- `render.py` : rend le HTML en PDF A4, signale toute page qui déborde et exporte un aperçu PNG par page.

## 1. Contenu d'abord
- Rassemble tout le contenu avant de toucher au design. Coupe tout ce qui ne sert pas au lecteur.
- Fixe le nombre de pages demandé et tiens-le : mieux vaut couper une phrase que déborder.
- Structure en sections numérotées (chiffres romains), chacune avec un titre court.

## 2. Direction artistique par défaut (« édition de luxe »)
- Fond ivoire #F6F1E7, encre #17150F, or #A8834A pour les accents, gris chaud #6E665A pour le secondaire, filets #D9CDB6, cartes #FBF8F2.
- Titres : Cormorant Garamond (600/700, italique 500 en or pour un mot clé). Texte : Inter 400/500/600, 7,4 à 9 pt selon la densité.
- Petites capitales espacées (letter-spacing 0,2 à 0,32 em) en or pour les surtitres et en-têtes de tableaux.
- Double cadre fin autour de la page, filet or sous l'en-tête, pied de page en petites capitales avec numéro de page.
- Composants : cartes à filet supérieur or, tableaux à filets fins (jamais de grilles pleines), pastilles colorées douces pour les statuts, citation en italique avec barre or.
- Beaucoup d'air, une seule couleur d'accent, aucun dégradé criard, aucune ombre lourde.
- Si l'utilisateur a une charte (couleurs, polices), elle remplace ces valeurs par défaut.

## 3. Polices hors ligne
- Dans le dossier du HTML : `npm i @fontsource/cormorant-garamond @fontsource/inter` (fonctionne même sans accès à Google Fonts).
- Déclare-les avec @font-face vers `node_modules/@fontsource/.../files/*-latin-<poids>-<style>.woff2` (déjà fait dans `template.html`).

## 4. Mise en page
- Une `div.page` par page A4 (210 × 297 mm, `@page{size:A4;margin:0}`), avec `page-break-after:always` et `overflow:hidden`.
- Grille 2 colonnes (`grid-template-columns:1fr 1fr`), sections pleine largeur avec `grid-column:1/-1`.
- Code et mots-clés dans des pastilles discrètes (fond #EFE6D4).

## 5. Rendu et vérifications (obligatoire)
1. `python3 render.py page.html sortie.pdf` (Playwright + Chromium requis).
2. S'il signale un débordement : resserre (taille de police, marges, texte) puis relance.
3. `pdfinfo` : bon nombre de pages. `pdffonts` : polices bien embarquées.
4. Regarde chaque aperçu PNG : alignements, textes coupés, chevauchements, équilibre entre les pages.
5. Livre le PDF seulement quand tout est propre.

## Interdits
- Inventer un contenu pour remplir l'espace.
- Utiliser des images de personnes réelles ou des logos de marques sans accord.
- Livrer sans avoir regardé le rendu page par page.
