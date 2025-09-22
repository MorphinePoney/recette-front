const API_URL = "http://localhost:3000/recipes"
const addRecipeBtn = document.getElementById("add-btn")
const modal = document.getElementById("modal")
const closeModalBtn = document.getElementById("close-modal")
const addRecipeForm = document.getElementById("add-recipe-form")
async function fetchRecipes() {
  try {
    const res = await fetch(API_URL)
    const recipes = await res.json()
    displayRecipes(recipes);
  } catch (error) {
    console.error("Erreur lors de la récupération des recettes :", error);
  }
}



function displayRecipes(recipes) {
  const container = document.getElementById("recipes-container");
  container.innerHTML = ""
  recipes.forEach((recipe) => {
    const card = document.createElement("div")
    card.className = "recipe-card"
    card.innerHTML = `
      <h2>${recipe.title}</h2>
      <p><strong>Temps de préparation :</strong> ${recipe.preparationTime}</p>
      <p><strong>Temps de cuisson :</strong> ${recipe.cookingTime}</p>
      <p><strong>Difficulté :</strong> ${recipe.difficulty}</p>
      <p><strong>Catégorie :</strong> ${recipe.category}</p>
      <p><strong>Instructions :</strong> ${recipe.instruction}</p>
      <p><strong>Ingrédients :</strong> ${recipe.ingredient.map((i) => i.name).join(", ")}</p>
        <div>
      <button class="edit-btn">Modifier</button>
      <button class="delete-btn" data-id="${recipe._id}">Supprimer</button> 
        </div>
      
    `;
    const editBtn = card.querySelector(".edit-btn")
    editBtn.addEventListener("click", () => {
      editModal(recipe)
    })
    const deleteBtn = card.querySelector(".delete-btn")
    deleteBtn.addEventListener("click", (e) => {
      const id = e.currentTarget.dataset.id
      deleteRecipe(id)
    })
    container.appendChild(card);
  });
}

async function editModal(recipe) {
  modal.classList.remove("hidden")
  addRecipeForm.reset()
  delete addRecipeForm.dataset.editId
  addRecipeForm.title.value = recipe.title
  addRecipeForm.preparationTime.value = recipe.preparationTime
  addRecipeForm.cookingTime.value = recipe.cookingTime
  addRecipeForm.difficulty.value = recipe.difficulty
  addRecipeForm.category.value = recipe.category
  addRecipeForm.instruction.value = recipe.instruction
  addRecipeForm.ingredient.value = recipe.ingredient.map(i => i.name).join(",")
  addRecipeForm.dataset.editId = recipe._id
  addRecipeForm.querySelector("button[type='submit'").textContent = "Modifier"

}



async function deleteRecipe(id) {
  await fetch(`${API_URL}/${id}`, {
    method: "DELETE"
  })
  await fetchRecipes()
}




addRecipeBtn.addEventListener("click", () => {
  modal.classList.remove("hidden")
  addRecipeForm.querySelector("button[type='submit'").textContent = "Ajouter"
  addRecipeForm.reset()
})

closeModalBtn.addEventListener("click", () => {
  modal.classList.add("hidden")
})

window.addEventListener("click", (e) => {
  if (e.target == modal) {
    modal.classList.add("hidden")
  }
})

addRecipeForm.addEventListener("submit", async (e) => {
  e.preventDefault()

  const data = {
    title: e.target.title.value,
    preparationTime: e.target.preparationTime.value,
    cookingTime: e.target.cookingTime.value,
    difficulty: e.target.difficulty.value,
    category: e.target.category.value,
    instruction: e.target.instruction.value,
    ingredient: e.target.ingredient.value.split(",").map(i => (i.trim()))
  }

  try {
    let res
    if (addRecipeForm.dataset.editId) {
      const id = addRecipeForm.dataset.editId
      res = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      modal.classList.add("hidden")
    }
    else {
      res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      modal.classList.add("hidden")
    }
  

    if (!res.ok) throw new Error("Erreur lors de l'ajout")
    addRecipeForm.reset()
    await fetchRecipes()
  } catch (e) {
    console.error(e)
  }
})




fetchRecipes()

