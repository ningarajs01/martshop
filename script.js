let buyBtn = document.querySelector(".but");
let cart = document.querySelector("#b1");


count = 0;

const cartHandler = () =>{
    buyBtn.addEventListener("click",function(){
        count++
        cart.innerHTML = `Cart ${count}`
    })
}

cartHandler()