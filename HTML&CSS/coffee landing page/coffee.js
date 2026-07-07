const darkbtn = document.getElementById("dark-mode-btn");

darkbtn.addEventListener("click" ,function (){
    document.body.classList.toggle("dark-mode");
});

let cartCount = 0;

const buyButtons = document.querySelectorAll(".buy-btn");
const cartDisplay = document.getElementById("cart-count");

buyButtons.forEach(button => {
    button.addEventListener("click", function () {
        cartCount++;
        cartDisplay.textContent = cart-count;
    });
});