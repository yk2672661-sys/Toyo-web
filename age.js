
let allProducts = [];

fetch("age.json")
  .then(res => res.json())
  .then(data => {
    allProducts = data;
  });

function filterByAge(ageGroup) {
  let output = "";
  let count = 0;

  for (let product of allProducts) {
    if (product.age === ageGroup && count < 5) {
      output += `
        <div class="toy-card">
          <span class="toy-badge">NEW</span>
          <img src="${product.image}" class="toy-img">

          <div class="toy-content">
            <h3>${product.productname}</h3>
            <p>${product.about}</p>

            <div class="toy-footer">
              <span class="price">${product.price}</span>
              <button class="buy-btn">Buy Now</button>
            </div>
          </div>
        </div>
      `;
      count++;
    }
  }

  document.querySelector("#input").innerHTML = `
    <div class="fun">
      ${output}
    </div>
  `;
}
