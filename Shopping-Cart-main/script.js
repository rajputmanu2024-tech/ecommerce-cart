const main = document.querySelector("#products");

const search = document.querySelector("#search");

const category = document.querySelector("#category");

const sort = document.querySelector("#sort");

let products = [];

async function getProducts() {

    let res = await fetch("https://dummyjson.com/products?limit=194");

    let data = await res.json();

    products = data.products;
    displayProducts(products);

    loadCategories(products);

}



getProducts();
function displayProducts(data) {

    main.innerHTML = "";

    data.forEach(el => {

        let card = document.createElement("div");

        card.className = "card";

        let img = document.createElement("img");
        img.src = el.thumbnail;

        let title = document.createElement("h3");
        title.innerText = el.title;

        let price = document.createElement("h2");
        price.className = "price";
        price.innerText = "₹" + Math.ceil(el.price);

        let desc = document.createElement("p");
        desc.innerText = el.description;

        let btn = document.createElement("button");

        btn.innerText = "Add To Cart";

        btn.onclick = (e) => {

            e.stopPropagation();
            let cart = JSON.parse(localStorage.getItem("cart")) || [];

            let exists = cart.find(item => item.id === el.id);

            if (exists) {
                alert("Product is already in the cart!");
            } else {
                cart.push(el);
                localStorage.setItem("cart", JSON.stringify(cart));
                alert("Product Added Successfully");
            }
        };

        card.onclick = () => {

            window.location.href = "product.html?id=" + el.id;

        };

        card.append(img, title, price, desc, btn);

        main.append(card);

    });

}

function loadCategories(data) {

    let cats = [...new Set(data.map(x => x.category))];

    cats.forEach(cat => {

        let option = document.createElement("option");

        option.value = cat;

        option.innerText = cat;

        category.append(option);

    });

}

search.oninput = filterProducts;

category.onchange = filterProducts;

sort.onchange = filterProducts;

function filterProducts() {

    let result = [...products];

    if (search.value) {

        result = result.filter(x =>

            x.title.toLowerCase()

                .includes(search.value.toLowerCase())

        );

    }

    if (category.value != "all") {

        result = result.filter(x => x.category == category.value);

    }

    if (sort.value == "low") {

        result.sort((a, b) => a.price - b.price);

    }

    if (sort.value == "high") {

        result.sort((a, b) => b.price - a.price);

    }

    displayProducts(result);

}