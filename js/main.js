const apiUrl = "https://www.themealdb.com/api/json/v1/1/random.php";

const btn = document.querySelector(".btn");
const mealName = document.querySelector(".meal-name");
const mealThumb = document.querySelector(".meal-thumb");
const mealVideo = document.querySelector(".meal-video");

async function getMeal() {
  const res = await fetch(apiUrl);
  const data = await res.json();
  const meal = data.meals[0];

  
  mealName.textContent = meal.strMeal;

  
  mealThumb.src = meal.strMealThumb;
  mealThumb.alt = meal.strMeal;

  
  const embedUrl = meal.strYoutube.replace("watch?v=", "embed/");
  mealVideo.src = embedUrl;
}

btn.addEventListener("click", getMeal);
