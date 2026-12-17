# RHAMNA MARKET

Catalogue de produits locaux de Benguerir, réalisé avec React et Vite.

## Installation

```bash
npm install
npm run dev
```

Ouvre ensuite l'adresse affichée par Vite (généralement http://localhost:5173).

## Fonctionnalités

- Catalogue de 12 produits
- Recherche par nom et description
- Filtre par catégorie
- Filtre de disponibilité (tous / en stock / rupture)
- Favoris gérés avec `useState`
- Panneau de détails d'un produit
- Interface responsive

## Structure

```text
src/
  components/
    Header.jsx
    SearchFilterBar.jsx
    ProductList.jsx
    ProductCard.jsx
    ProductDetail.jsx
  data/products.js
  modules/ProductCard.module.css
  App.jsx
  App.css
  main.jsx
```

## Travail collaboratif GitHub

Chaque membre doit travailler sur sa branche dédiée, puis ouvrir une Pull Request vers `main`.
Ne développez pas directement sur `main`.
