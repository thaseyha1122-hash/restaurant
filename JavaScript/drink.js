const beverage = [
    {
        name : "COCA",
        description : "$1.00 KHR 4,000",
        price : 1.00,
        image :"https://cdn.redbox.menu/cache-prod/a00919bb-39e8-4058-8b2b-aa14f9b8ccb0__lg.jpg"
    },
    {
        name : "SPRITE",
        description : "Best Drink",
        price : 1.00,
        image : "https://cdn.redbox.menu/cache-prod/391ecc6d-da6e-4ee3-ad53-f51ea0723e18__lg.jpg"
    },
    {
        name : "BALDUZZI CLASSIC",
        description : "BALDUZZI CLASSIC ឆ្ងាញ់",
        price : 9.00,
        image : "https://cdn.redbox.menu/cache-prod/fac4d4c5-3138-45cb-9db9-f1e517ccbed4__lg.jpg"
    },
    {
        name : "Ganzberg Beer",
        description : "រសជាតិឆ្ងាញ់ពិសា។",
        price : 20.00,
        image : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4nPf23s36RzRRk1msqFVGOVi1GIupCM-uOeG_CPcqlw&s"
    }
]

const beverages = document.querySelector("#beverage");

beverage.forEach(food => {
    beverages.innerHTML += `
        <div class="box">
            <img src="${food.image}" alt="${food.name}">
            <div class="details">
                <h4>${food.name}</h4>
                <p>${food.description}</p>
                <p class="price">${food.price.toFixed(2)}$</p>
            </div>
        </div>
    `;
});