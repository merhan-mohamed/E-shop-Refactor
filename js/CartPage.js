// Welcome Username at Navbar
const User = localStorage.getItem("User");
const LoginPageWelcome = document.querySelector("#LoginPage .Head");
const UserCapital = User.split(" ")
  .map((s) => s.charAt(0).toUpperCase() + s.substring(1))
  .join(" ");
LoginPageWelcome.innerText = `Welcome ${UserCapital}`;

//
const GhostDiv = document.getElementById("ghost");
const UserDivToggle = document.getElementById("UserDiv");
function DisplayDiv() {
  if (User !== "") {
    GhostDiv.style.display = "none";
    UserDivToggle.style.display = "flex";
  } else {
    GhostDiv.style.display = "flex";
    UserDivToggle.style.display = "none";
  }
}
DisplayDiv();

//LOGOUT
const LogOutBtn = document.getElementById("logout");
LogOutBtn.addEventListener("click", () => {
  localStorage.clear();
  setTimeout(() => {
    window.location = "index.html";
  }, 200);
});

//Get Details Of Cart Item;
const Cart = document.querySelector(".cart");
const IsCartPage = document.createElement("div");
IsCartPage.classList.add("IsCartPage")
Cart.append(IsCartPage);


//local Storage
let AllMyProducts = JSON.parse(localStorage.getItem("cart"));
let SelectedItems = AllMyProducts.map((item) => {
  return `
    <div class="card mb-3 mt-5 p-3" style="width:30rem">
    <div class="row g-0">
    <div class="col-md-4">
    <img src=${item.image} class="img-fluid rounded-start p-2 mt-3" alt="...">
    </div>
    <div class="col-md-8">
      <div class="card-body">
        <p class="card-title fw-bold" id="ttt">${item.title}</p>
        <p class="card-category fw-bold">${item.category}</p>
        <p class="card-color fw-bold">${item.color}</p>
        <p class="card-price fw-bold">
       <span class="text-decoration-line-through ">${item.discount}</span>
       <span class="discountPrice"> EGP ${item.price}</span>
        </p>
      </div>
      <div class="detailsnum d-flex justify-content-between align-items-center">
        <button class="bg-primary text-light border-0 p-2 rounded-1" id="RemoveBTN">Remove From Cart</button>
        <div class="quanityDiv">
        <button class="border-0 bg-transparent space text-danger fs-3" id ="decreament"> - </button>
        <button class="border-0 bg-transparent space text-success fs-3" id="increament"> + </button>
        <button class="border-0 bg-transparent space text-primary fs-3" id="qty"> 1 </button>
     </div>
      </div>
    </div>
  </div>
    </div>
  `;
});

IsCartPage.innerHTML = SelectedItems;

//Total Price & Quantity
//QUANTITY
 const EachCards = document.querySelectorAll(".cart .card");
  console.log("mkmk" ,EachCards);
[...EachCards].forEach((item) => {
  item.addEventListener("click", (e)=> {
    const numberBTN = item.querySelector("#qty");
    let quantity = numberBTN.textContent;
    console.log(quantity);
    const decreamentBTN = item.querySelector("#decreament");
    if (e.target.id === "decreament" && quantity > 1) {
      quantity--;
      if (quantity === 1) {
        decreamentBTN.style.color = "#999";
      }
    } else {
      if (e.target.id === "increament") {
        quantity++;
        decreamentBTN.style.color = "#333";
      }
    }
    numberBTN.textContent = quantity;
    UpdatePrice()
  });
  })
//TOTAL
const TotalPrice = document.querySelector(".Total");
const UpdatePrice = () => {
  const EachCards = document.querySelectorAll(".cart .card");
  let total = 0;
  EachCards.forEach((item) => {
    console.log(item)
    
    const numberELE = item.querySelector("#qty").textContent;
    const Price = item.querySelector(".discountPrice").textContent;
    const PriceELE = Price.replace("EGP", "");
    total += PriceELE * numberELE;
  });
  TotalPrice.textContent = `Total: ${total}`;
  console.log(total);
};
UpdatePrice();

//Remove From Cart
EachCards.forEach((item) => {
  var RemoveBtt = item.querySelectorAll("#RemoveBTN")
  console.log("klkl" ,RemoveBtt)
  for(var i=0; i<RemoveBtt.length; i++ ){
  var button = RemoveBtt[i]
  button.addEventListener("click", function(e){
       var buttonClicked = e.target
       buttonClicked.parentElement.parentElement.parentElement.parentElement.remove()
   
  })
} 
})






