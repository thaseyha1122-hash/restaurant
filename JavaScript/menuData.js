// display category main Course 
const mainCourse = [
    {
        name : "ឈុតធំគោឡើងភ្នំ",
        description : "សាច់គោអាំងឈ្ងុយឆ្ងាញ់។",
        price : 15.00,
        image :"./assets/menuImage/662067499_1413095740845656_374090164243200830_n.jpg"
    },
    {
        name : "ឈុតឆាត្រកួត",
        description : "ឈ្ងុយឆ្ងាញ់ជាមួយបន្លែស្រស់ៗ",
        price : 8.00,
        image : "./assets/menuImage/ឈុតឆាត្រកួន.jpg"
    },
    {
        name : "ឈុតតូចគោឡើងភ្នំ",
        description : "សាច់គោទឹកជ្រលក់ពិសេស។",
        price : 9.00,
        image : "https://scontent.fpnh10-1.fna.fbcdn.net/v/t39.30808-6/473348141_122195001278175133_3830858208211098291_n.jpg?stp=cp6_dst-jpg_tt6&cstp=mx2048x2048&ctp=s2048x2048&_nc_cat=109&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeGqug6jNyE4Dc0Y0QwTvyAS0WbGQl9fldLRZsZCX1-V0glyf6FHoILTD6DZgpmxrlA0A2CVXYKjNR4cJlNWtlPp&_nc_ohc=cM_BnbSzozEQ7kNvwH6PYaS&_nc_oc=Adqr0611iDiIgYtGM1CYJq0OFArKLQgojtXQDPtH_xRGfhm9bhbynoYzepaop9-2pAE&_nc_zt=23&_nc_ht=scontent.fpnh10-1.fna&_nc_gid=pz5vzc9Fy6P__QrMzumAKA&_nc_ss=7b3a8&oh=00_AQW2qujUCNJxJrD4ePHw4Wi5ELVJ1jVR6fNDFnuCvVGPJw&oe=6B31405E"
    },
    {
        name : "ទាអាំង&ម្ជូរគ្រឿង",
        description : "រសជាតិជូរហឹរឆ្ងាញ់ពិសា។",
        price : 10.00,
        image : "./assets/menuImage/933143581_122129164755162752_2155801954150151926_n.jpg"
    }
]

const main = document.querySelector("#main-course");

mainCourse.forEach(food => {
    main.innerHTML += `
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

// display category rice and noodle
const riceNoodle = [
    {
        name : "បាយឆា",
        description : "បាយឆាសាច់គោឈ្ងុយឆ្ងាញ់។",
        price : 2.50,
        image :"https://i.pinimg.com/1200x/ac/94/2f/ac942f6e3f1f9eca5fa2e5529cbe9121.jpg"
    },
    {
        name : "បាយឆាគ្រឿងសមុទ្រ",
        description : "បាយឆាគ្រឿងសមុទ្រឈ្ងុយឆ្ងាញ់",
        price : 3.00,
        image : "https://i.pinimg.com/736x/f9/e2/41/f9e241ccaa831e1d63727fbeae6e5113.jpg"
    },
    {
        name : "បាយស",
        description : "បាយស អង្ករស្រូវថ្មី",
        price : 0.50,
        image : "https://i.pinimg.com/1200x/e8/a3/5b/e8a35b6a9e5553bb3cd17efa43709e10.jpg"
    },
    {
        name : "បាយឆាម្រះព្រៅ",
        description : "រសជាតិជូរហឹរឆ្ងាញ់ពិសា។",
        price : 2.50,
        image : "https://i.pinimg.com/736x/4e/89/3d/4e893d7874bd2d101807dbe2e1d0e97f.jpg"
    }
]

const riceNoodles = document.querySelector("#rice-noodle");

riceNoodle.forEach(food => {
    riceNoodles.innerHTML += `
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

// display categate vegetable 

const vegetable = [
    {
        name : "ឈុតធំគោឡើងភ្នំ",
        description : "សាច់គោអាំងឈ្ងុយឆ្ងាញ់។",
        price : 15.00,
        image :"./assets/menuImage/964923498_4600459430195655_645682081349313405_n.jpg"
    },
    {
        name : "បន្លែឈុតធំ",
        description : "ឈ្ងុយឆ្ងាញ់ជាមួយបន្លែស្រស់ៗ",
        price : 8.00,
        image : "./assets/menuImage/495158968_996093336048838_4483189766705091660_n.jpg"
    },
    {
        name : "បន្លែសម្រាប់ឆាត្រកួន",
        description : "បន្លែពិសេស។",
        price : 9.00,
        image : "./assets/menuImage/image3.png"
    },
    {
        name : "បន្លែស៊ុប",
        description : "បន្លែស៊ុបពិសេស",
        price : 10.00,
        image : "./assets/menuImage/images.jpeg"
    }
]


const vegetables = document.querySelector("#vegetable");

vegetable.forEach(food => {
    vegetables.innerHTML += `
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
// display soup 

const soup = [
    {
        name : "ស៊ុបបួស",
        description : "រសជាតិឆ្ងាញ់ បែបធម្មជាតិ",
        price : 15.00,
        image :"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTiubWOq0u1unHIC_wQqVgRs0b4eTTjey2xa_Vk0_yGIFePy_sfZHuYJhXJ&s=10"
    },
    {
        name : "ស៊ុបគោឆ្នាំងដី​ ",
        description : "ស៊ុបគោឆ្នាំងដី រសជាតិឆ្ងាញ់​",
        price : 10.00,
        image :"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjWERj2NaKq_c0iTWno245R5jM2Iw__jjwZ7DAHYUJLZK5cOBzglETZPVn&s=10"
    },
    {
        name : "ស៊ុបគោ",
        description : "ស៊ុបគោពិសេស",
        price : 9.00,
        image : "./assets/menuImage/images (1).jpeg"
    },
    {
        name : "ស៊ុប2រសជាតិ",
        description : "រសជាតិជូរហឹរឆ្ងាញ់ពិសា។",
        price : 10.00,
        image : "https://scontent.fpnh10-1.fna.fbcdn.net/v/t39.30808-6/838790748_122125294599260622_6827611936062440307_n.jpg?stp=dst-jpg_tt6&cstp=mx1280x1270&ctp=s1280x1270&_nc_cat=106&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=aa7b47&_nc_eui2=AeE26xoI1hCf-iyzXY-SS-X4MjCY5kT0M8YyMJjmRPQzxvacY_V_fRdeYL7uB-VD8z_-5tDGRPMgSq5-DyMX5PSk&_nc_ohc=O6-nSkHiyQ0Q7kNvwEtbziv&_nc_oc=AdqNUvzCoXRtXTzivkNZTJpWF05eUlatSS0fJ2HQCNEg8lvm-nxKH9VtqhfYqeD96oo&_nc_zt=23&_nc_ht=scontent.fpnh10-1.fna&_nc_gid=lLAEmqbpUhS3Qnh4cYdj9A&_nc_ss=7b3a8&oh=00_AQWYmM1b4D4VV6hCAHKsb9Ix-Vz9UjW9raUsvlKm9VkNIg&oe=6B315F8B"
    }
]

const soups = document.querySelector("#soup");

soup.forEach(food => {
    soups.innerHTML += `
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

// sea food 

const seaFood = [
    {
        name : "ងាវ",
        description : "ងាវអាំងឈ្ងុយឆ្ងាញ់។",
        price : 10.00,
        image :"https://i.pinimg.com/1200x/3a/0a/42/3a0a42edc82686cc0f2e085b969e6fbf.jpg"
    },
    {
        name : "មឹកអាំង",
        description : "មឹកអាំងឈ្ងុយឆ្ងាញ់",
        price : 8.00,
        image : "https://i.pinimg.com/1200x/35/50/60/3550600782205144712eacc685ff8773.jpg"
    },
    {
        name : "បង្កងអាំង",
        description : "បង្កងអាំងទឹកជ្រលក់ពិសេស។",
        price : 9.00,
        image : "https://i.pinimg.com/736x/9a/9d/78/9a9d78792f479e338522152597c4fbda.jpg"
    },
    {
        name : "ឆាក្ដាម",
        description : "រសជាតិជូរហឹរឆ្ងាញ់ពិសា។",
        price : 10.00,
        image : "https://i.pinimg.com/1200x/18/3b/9e/183b9e8163b5db33ebda67a388a05e9d.jpg"
    }
]

const seaFoods = document.querySelector("#sea-food");

seaFood.forEach(food => {
    seaFoods.innerHTML += `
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

//desserts
const dessert = [
    {
        name : "នំកង",
        description : "ឈ្ងុយឆ្ងាញ់។",
        price : 1.00,
        image :"https://i.pinimg.com/1200x/96/79/f4/9679f43873054dc5bfc1caab11f9b421.jpg"
    },
    {
        name : "នំផ្លែអាយ",
        description : "ឈ្ងុយឆ្ងាញ់",
        price : 1.00,
        image : "./assets/menuImage/fe04430aa962a32faefd036470ea5fac.jpg"
    },
    {
        name : "នំចក្កច័ន្ទ",
        description : "នំចក្កច័ន្ទ ឈ្ងុយឆ្ងាញ់",
        price : 1.50,
        image : "./assets/menuImage/0a12509c552971efcf6e4f8cb6cf53f1.jpg"
    },
    {
        name : "ទាអាំង&ចេកអាំងខ្មែរ",
        description : "រសជាតិឆ្ងាញ់ពិសា។",
        price : 10.00,
        image : "./assets/menuImage/05089f90e8df44b4c0734a007dfa58a7.jpg"
    }
]
const desserts = document.querySelector("#dessert");

dessert.forEach(food => {
    desserts.innerHTML += `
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

// beverage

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
