const recipes = [
  { id:1, name:"Apple Smoothie", ingredients:"Apple, Milk, Honey", time:"10 mins", category:"Beverage" },
  { id:2, name:"Banana Milkshake", ingredients:"Banana, Milk, Sugar", time:"8 mins", category:"Beverage" },
  { id:3, name:"Vegetable Salad", ingredients:"Carrot, Tomato, Cucumber", time:"15 mins", category:"Healthy" },
  { id:4, name:"Carrot Soup", ingredients:"Carrot, Onion, Butter", time:"25 mins", category:"Healthy" },
  { id:5, name:"Fruit Bowl", ingredients:"Apple, Banana, Orange", time:"5 mins", category:"Healthy" },
  { id:6, name:"Milk Porridge", ingredients:"Milk, Oats, Sugar", time:"15 mins", category:"Breakfast" },
  { id:7, name:"Veg Sandwich", ingredients:"Bread, Tomato, Cucumber", time:"10 mins", category:"Snack" },
  { id:8, name:"Banana Pancakes", ingredients:"Banana, Flour, Milk", time:"20 mins", category:"Breakfast" },
  { id:9, name:"Apple Dessert Bowl", ingredients:"Apple, Cream, Sugar", time:"15 mins", category:"Dessert" },
  { id:10, name:"Vegetable Stir Fry", ingredients:"Carrot, Beans, Capsicum", time:"20 mins", category:"Snack" }
];

function displayRecipes(list) {
  const container = document.getElementById("recipeList");
  container.innerHTML = "";

  const cards = list.map(r => `
    <div class="recipe-card">
      <h3>${r.name}</h3>
      <p><strong>Ingredients:</strong> ${r.ingredients}</p>
      <p><strong>Time:</strong> ${r.time}</p>
      <span class="badge">${r.category}</span>
    </div>
  `).join('');

  container.innerHTML = cards;
}


function filterRecipe(category) {
  const filtered =
    category === "all"
      ? recipes
      : recipes.filter(r => r.category.toLowerCase() === category.toLowerCase());

  displayRecipes(filtered);
}

function displayRecipes(list) {
  const container = document.getElementById("recipeList");
  container.innerHTML = "";

  if (list.length === 0) {
    container.innerHTML = "<p>No recipes found for this category.</p>";
    return;
  }

  const cards = list.map(r => `
    <div class="recipe-card">
      <h3>${r.name}</h3>
      <p><strong>Ingredients:</strong> ${r.ingredients}</p>
      <p><strong>Time:</strong> ${r.time}</p>
      <span class="badge">${r.category}</span>
    </div>
  `).join('');

  container.innerHTML = cards;
}

// Load all recipes initially
displayRecipes(recipes);
