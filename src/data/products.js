export const products = [
  { id: 1, name: "Huile d'olive", category: "Épicerie", price: 85, unit: "L", stock: true, seller: "Coopérative Al Amal", description: "Huile d'olive locale, pressée à froid et soigneusement conditionnée.", emoji: "🫒", color: "#e8efcf" },
  { id: 2, name: "Miel naturel", category: "Épicerie", price: 120, unit: "pot", stock: true, seller: "Ruchers de Rhamna", description: "Miel naturel récolté auprès des apiculteurs de la région.", emoji: "🍯", color: "#f8e6c5" },
  { id: 3, name: "Pain traditionnel", category: "Boulangerie", price: 4, unit: "pièce", stock: true, seller: "Four du quartier", description: "Pain frais préparé chaque matin selon une recette traditionnelle.", emoji: "🥖", color: "#f4e2c8" },
  { id: 4, name: "Dattes", category: "Fruits", price: 35, unit: "kg", stock: true, seller: "Épicerie Saada", description: "Dattes sélectionnées, idéales pour vos pauses gourmandes.", emoji: "🌴", color: "#f0dfd0" },
  { id: 5, name: "Lait frais", category: "Produits laitiers", price: 8, unit: "L", stock: true, seller: "Ferme locale", description: "Lait frais conservé au froid et prêt à consommer.", emoji: "🥛", color: "#e1edf5" },
  { id: 6, name: "Œufs fermiers", category: "Produits laitiers", price: 18, unit: "douzaine", stock: true, seller: "Ferme Al Khair", description: "Œufs frais provenant d'un élevage local.", emoji: "🥚", color: "#f5edda" },
  { id: 7, name: "Tomates", category: "Légumes", price: 7, unit: "kg", stock: true, seller: "Marché central", description: "Tomates fraîches et mûres, parfaites pour vos salades.", emoji: "🍅", color: "#f8dfd9" },
  { id: 8, name: "Pommes de terre", category: "Légumes", price: 6, unit: "kg", stock: false, seller: "Marché central", description: "Pommes de terre de saison, polyvalentes en cuisine.", emoji: "🥔", color: "#eee5d8" },
  { id: 9, name: "Oranges", category: "Fruits", price: 9, unit: "kg", stock: true, seller: "Verger Rhamna", description: "Oranges juteuses et riches en saveur.", emoji: "🍊", color: "#f9e6cf" },
  { id: 10, name: "Fromage frais", category: "Produits laitiers", price: 22, unit: "boîte", stock: false, seller: "Laiterie Nour", description: "Fromage frais doux, fabriqué en petite quantité.", emoji: "🧀", color: "#f5edcf" },
  { id: 11, name: "Menthe fraîche", category: "Légumes", price: 3, unit: "botte", stock: true, seller: "Marché central", description: "Menthe fraîche et parfumée pour le thé et les recettes.", emoji: "🌿", color: "#deeedf" },
  { id: 12, name: "Amandes", category: "Épicerie", price: 95, unit: "kg", stock: true, seller: "Produits du terroir", description: "Amandes croquantes soigneusement triées.", emoji: "🥜", color: "#eee4d6" }
];

export const categories = ["Toutes", ...new Set(products.map((product) => product.category))];
