/* =====================================
   MONO FURNITURE - JAVASCRIPT
===================================== */


/* =====================================
   MOBILE MENU
===================================== */


const menuButton = document.querySelector(".menu-button");

const navigation = document.querySelector(".navigation");


if(menuButton){


    menuButton.addEventListener("click",()=>{


        navigation.classList.toggle("active");


    });


}



/* =====================================
   HEADER SCROLL EFFECT + HIDE ON SCROLL
===================================== */


const header = document.querySelector(".header");

let lastScroll = 0;


window.addEventListener("scroll", () => {


    let currentScroll = window.scrollY;



    // Change header style after scrolling

    if(currentScroll > 80){


        header.style.background =
        "rgba(255,255,255,0.95)";


        header.style.boxShadow =
        "0 10px 30px rgba(0,0,0,0.12)";


    } else {


        header.style.background =
        "rgba(255,255,255,0.75)";


        header.style.boxShadow =
        "none";


    }




    // Hide header when scrolling down

    if(currentScroll > lastScroll && currentScroll > 150){


        header.classList.add("hide");


    }


    // Show header when scrolling up

    else {


        header.classList.remove("hide");


    }



    lastScroll = currentScroll;




});







/* =====================================
   SCROLL REVEAL ANIMATION
===================================== */


const revealElements =
document.querySelectorAll(
".collection-card, .story-text, .story-image, .feature, .review-box"
);



const revealObserver =
new IntersectionObserver(
(entries)=>{


entries.forEach(entry=>{


if(entry.isIntersecting){


entry.target.classList.add("show");


}


});


},
{
threshold:0.15
}
);




revealElements.forEach(element=>{


element.classList.add("hidden");


revealObserver.observe(element);


});







/* =====================================
   COLLECTION CARD HOVER
===================================== */


const cards =
document.querySelectorAll(".collection-card");



cards.forEach(card=>{


card.addEventListener(
"mouseenter",
()=>{


card.style.transform =
"translateY(-12px)";


card.style.transition =
"0.4s";


}
);



card.addEventListener(
"mouseleave",
()=>{


card.style.transform =
"translateY(0)";


}
);


});







/* =====================================
   SMOOTH ANCHOR SCROLL
===================================== */


document.querySelectorAll('a[href^="#"]')
.forEach(anchor=>{


anchor.addEventListener(
"click",
function(e){


const target =
document.querySelector(
this.getAttribute("href")
);



if(target){


e.preventDefault();


target.scrollIntoView({

behavior:"smooth"

});


}



});


});







/* =====================================
   FOOTER YEAR
===================================== */


const year =
document.querySelector(".year");


if(year){


year.textContent =
new Date().getFullYear();


}

/* =====================================
   SEARCH & FILTER
===================================== */

const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const products = document.querySelectorAll(".product-card");

if (searchInput && categoryFilter) {

    function filterProducts() {

        const searchText = searchInput.value.toLowerCase();
        const selectedCategory = categoryFilter.value;

        products.forEach(product => {

            const title = product.querySelector("h3").textContent.toLowerCase();
            const category = product.dataset.category;

            const matchesSearch = title.includes(searchText);
            const matchesCategory =
                selectedCategory === "all" ||
                category === selectedCategory;

            product.style.display =
                (matchesSearch && matchesCategory) ? "" : "none";

        });

    }

    searchInput.addEventListener("input", filterProducts);
    categoryFilter.addEventListener("change", filterProducts);

}


/* =====================================
   FEATURE SLIDER
===================================== */

const slides = document.querySelectorAll(".feature-slide");

if (slides.length > 1) {

    let currentSlide = 0;

    setInterval(() => {

        slides[currentSlide].classList.remove("active");

        currentSlide = (currentSlide + 1) % slides.length;

        slides[currentSlide].classList.add("active");

    }, 5000);

}

/* =====================================
   ADD TO CART
===================================== */


const cartButtons = document.querySelectorAll(".add-cart");


cartButtons.forEach(button=>{


button.addEventListener("click",()=>{


const product =
button.closest(".product-card");



const item = {


name: product.dataset.name,

price: product.dataset.price,

image: product.dataset.image,

quantity:1


};




let cart =
JSON.parse(localStorage.getItem("cart")) || [];




const existing =
cart.find(product =>
product.name === item.name
);




if(existing){

existing.quantity++;

}

else{

cart.push(item);

}



localStorage.setItem(
"cart",
JSON.stringify(cart)
);
updateCartCount();


alert(item.name + " added to cart");



});


});
/* =====================================
   DISPLAY CART + QUANTITY CONTROLS
===================================== */

const cartContainer = document.getElementById("cartItems");


if(cartContainer){


let cart = JSON.parse(localStorage.getItem("cart")) || [];



function displayCart(){


cartContainer.innerHTML = "";


let total = 0;



cart.forEach((item,index)=>{


total += Number(item.price) * item.quantity;



cartContainer.innerHTML += `

<div class="cart-item">


<img src="${item.image}" alt="${item.name}">



<div class="item-details">

<h2>${item.name}</h2>


<div class="quantity-control">


<button class="quantity-btn minus" data-index="${index}">
−
</button>


<span>
${item.quantity}
</span>


<button class="quantity-btn plus" data-index="${index}">
+
</button>


</div>


</div>




<div class="item-price">

€${(Number(item.price) * item.quantity).toLocaleString()}

</div>




<button class="remove-item" data-index="${index}">

<i class="fa-solid fa-trash"></i>

</button>



</div>

`;



});





document.getElementById("cartSubtotal").textContent =
"€" + total.toLocaleString();



document.getElementById("cartTotal").textContent =
"€" + total.toLocaleString();





/* PLUS BUTTON */

document.querySelectorAll(".plus")
.forEach(button=>{


button.addEventListener("click",()=>{


let index = button.dataset.index;


cart[index].quantity++;


saveCart();


});


});






/* MINUS BUTTON */

document.querySelectorAll(".minus")
.forEach(button=>{


button.addEventListener("click",()=>{


let index = button.dataset.index;


if(cart[index].quantity > 1){

cart[index].quantity--;

}

else{

cart.splice(index,1);

}


saveCart();


});


});







/* REMOVE BUTTON */


document.querySelectorAll(".remove-item")
.forEach(button=>{


button.addEventListener("click",()=>{


let index = button.dataset.index;


cart.splice(index,1);


saveCart();


});


});



}





function saveCart(){

localStorage.setItem(
"cart",
JSON.stringify(cart)
);


updateCartCount();

displayCart();

}



displayCart();


}

/* =====================================
   CART COUNTER
===================================== */


function updateCartCount(){


const cartCount =
document.querySelector(".cart-count");


if(cartCount){


let cart =
JSON.parse(localStorage.getItem("cart")) || [];



let totalItems = 0;


cart.forEach(item=>{

totalItems += item.quantity;

});



cartCount.textContent = totalItems;


}



}



updateCartCount();

/* =====================================
   HERO IMAGE SLIDER
===================================== */


const hero = document.querySelector(".hero");


if(hero){


const heroImages = [

"images/hero11.jpg",

"images/hero12.jpg",

"images/hero13.jpg"

];



let heroIndex = 0;



// Load first image immediately

hero.style.backgroundImage =

`
linear-gradient(
rgba(0,0,0,.35),
rgba(0,0,0,.45)
),
url("${heroImages[0]}")
`;





setInterval(()=>{


heroIndex++;



if(heroIndex >= heroImages.length){

heroIndex = 0;

}



hero.style.backgroundImage =

`
linear-gradient(
rgba(0,0,0,.35),
rgba(0,0,0,.45)
),
url("${heroImages[heroIndex]}")
`;



},5000);



}

/* =========================
   FABRIC BRANDS SLIDER
========================= */

const fabricSlides = document.querySelectorAll(".fabric-slide");
const fabricDots = document.querySelectorAll(".fabric-dot");

const fabricPrev = document.querySelector(".fabric-prev");
const fabricNext = document.querySelector(".fabric-next");

let currentFabricSlide = 0;
let fabricAutoSlide;


/* SHOW SLIDE */

function showFabricSlide(index) {

    if (!fabricSlides.length) return;

    currentFabricSlide =
        (index + fabricSlides.length) % fabricSlides.length;


    fabricSlides.forEach((slide, i) => {
        slide.classList.toggle(
            "active",
            i === currentFabricSlide
        );
    });


    fabricDots.forEach((dot, i) => {
        dot.classList.toggle(
            "active",
            i === currentFabricSlide
        );
    });
}


/* NEXT */

function nextFabricSlide() {

    showFabricSlide(currentFabricSlide + 1);

}


/* PREVIOUS */

function previousFabricSlide() {

    showFabricSlide(currentFabricSlide - 1);

}


/* BUTTONS */

if (fabricNext) {

    fabricNext.addEventListener(
        "click",
        nextFabricSlide
    );

}


if (fabricPrev) {

    fabricPrev.addEventListener(
        "click",
        previousFabricSlide
    );

}


/* DOTS */

fabricDots.forEach((dot, index) => {

    dot.addEventListener("click", () => {

        showFabricSlide(index);

        startFabricAutoSlide();

    });

});


/* AUTOMATIC SLIDE */

function startFabricAutoSlide() {

    clearInterval(fabricAutoSlide);

    fabricAutoSlide = setInterval(() => {

        nextFabricSlide();

    }, 5000);

}


if (fabricSlides.length) {

    startFabricAutoSlide();

}
