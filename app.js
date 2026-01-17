let input = document.querySelector("input");
let button = document.querySelector("button");
let list = document.querySelector(".list");

function searchRecipInp(valc) {
  if (!valc) return alert("please enter a value");

  const itemApi = fetch(
    `https://forkify-api.herokuapp.com/api/v2/recipes?search=${valc}`
  );

  itemApi
    .then(function (result) {
      return result.json();
    })
    .then(function (result) {
      console.log(result);
      const { data } = result;
      const { recipes } = data;
      console.log(recipes);
      let html = "";

      recipes.forEach(function (recipe) {
        html += `
    <div class="row active" onclick="secondApiDisplay(this)" id="${recipe.id}">
      <img src="${recipe.image_url}" />
      <div>
        <p>${recipe.title}</p>
        <span>${recipe.publisher}</span>
      </div>
    </div>`;
      });
      list.innerHTML = html;
      //     const recipeLoop = recipes.map(function (recipes) {
      //       return `
      //   <div class="row active">
      //     <img src="${recipes.image_url}" />
      //     <div>
      //       <p>${recipes.title}</p>
      //       <span>${recipes.publisher}</span>
      //     </div>
      //   </div>`;
      //     });
      // console.log(recipeLoop.join(""));
      // list.innerHTML = recipeLoop.join("");
    })
    .catch(function (err) {
      console.log(err);
    });
}

function secondApiDisplay(elemet) {
  const eleId = elemet.id;

  fetch(`https://forkify-api.herokuapp.com/api/v2/recipes/${eleId}`)
    .then(function (result) {
      return result.json();
    })
    .then((result) => {
      const main = document.querySelector(".main");
      console.log(result);
      const { data } = result;

      const { recipe } = data;
      console.log(recipe);
      const {
        cooking_time,
        image_url,
        id,
        publisher,
        servings,
        source_url,
        title,
        ingredients,
      } = recipe;
      const myLi = ingredients
        .map(function (ingre) {
          return `<li>${ingre.description} ${ingre.quantity} ${ingre.unit}</li>`;
        })
        .join("");
      main.innerHTML = ` <div class="image">
          <img src="${image_url}" alt="" />
          <div class="label">${title}</div>
        </div>

        <div class="meta">
          <div>⏱ ${cooking_time}</div>
          <div>👥${servings}</div>
          <div class="save">🔖</div>
        </div>

        <div class="ingredients-title">RECIPE INGREDIENTS</div>

        <div class="ingredients">
          <ul>
          ${myLi}
    
          </ul>

          <ul>
             ${myLi}
          </ul>
        </div>`;

      console.log(
        cooking_time,
        image_url,
        id,
        publisher,
        servings,
        source_url,
        title
      );
    })
    .catch((err) => {
      console.log(err);
    });
}

button.addEventListener("click", () => {
  searchRecipInp(input.value);
});
input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    searchRecipInp(input.value);
  }
});
