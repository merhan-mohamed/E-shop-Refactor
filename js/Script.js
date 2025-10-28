// Search Input
const SearchBar = (e) => {
  const value = e.currentTarget.value.trim().toLowerCase();
  const cards = document.querySelectorAll(".main .card");
  const page = document.getElementById("page")
  for (let card of cards) {
    const TextSearch = [...card.querySelectorAll("#Title, #Category, #Color")];
    if (
      TextSearch.some((item) => item.textContent.toLowerCase().includes(value))
    ) {
      card.style.display = "";
      page.style.display = "none"
       
    } else {
      card.style.display = "none";
    }
  }
};
const SearchedItem = document.querySelector(".SerachInput input");
SearchedItem.addEventListener("keyup", SearchBar);
// End Search Input

// Select Bar
const SelectBar = (e) => {
  const value = e.currentTarget.value;
  const Input = document.querySelector(".SerachInput input");
  if (value === "Title") {
    Input.placeholder = "Enter Your Title";
  } else {
    Input.placeholder = "Enter Your Category";
  }
};
document.querySelector(".form-select").addEventListener("click", SelectBar);
// End Of Select Bar

//Pagination
CardsPerPage = 6;
// to make total cards as array
const DataContainer = document.getElementsByClassName("mainGap");
//
const Pagination = document.getElementsByClassName("pagination");
const pageNumbers = document.getElementById("page-numbers");
const prevBtn = document.querySelector(".pagination #prevButton");
const nextBtn = document.querySelector(".pagination #nextButton");
const PageBtn = document.querySelectorAll("#NUM");
// to make total cards as array
const Cards = document.querySelectorAll(".main .card");
// Calculate the total number of pages
const TotalPages = Math.ceil(Cards.length / CardsPerPage);
let CurrentPage = 1;
// Function to display cards for a specific page
function displayPage(page) {
  CurrentPage = page;
  const startIndex = (CurrentPage - 1) * CardsPerPage;
  const endIndex = startIndex + CardsPerPage;

 Cards.forEach((card, index) => {
    if (index >= startIndex && index < endIndex) {
      card.style.display = "block";
      nextBtn.classList.remove("disabled");
      prevBtn.classList.remove("disabled");
    } else {
      card.style.display = "none";
    }
  });
}
displayPage(CurrentPage);
// Next Button
function nextButtonControll() {
  if (CurrentPage < TotalPages) {
    CurrentPage++;
    if (CurrentPage > 0) {
      displayPage(CurrentPage);
    }
  } else {
    if (CurrentPage >= TotalPages) nextBtn.classList.add("disabled");
  }
}
// Previous Button
function prevButtonControll() {
  if (CurrentPage <= TotalPages) {
    CurrentPage--;
    if (CurrentPage >= 1) {
      displayPage(CurrentPage);
    } else {
      if (CurrentPage <= 0) {
        prevBtn.classList.add("disabled");
      }
    }
  }
}
// End Of Pagination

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

// AddToCart
const CartItems = document.querySelector("#Cart span");
const CartBtn = document.querySelectorAll("#AddToCartBtn");
const CartElementTitle = document.getElementById("CartElement");
CartBtn.forEach((button) => {
  button.addEventListener("click", (e) => {
    const cardDetails = e.target.closest(".card");
    console.log("carddetails", cardDetails);
    AddToCart(cardDetails);
  });
});
const AddToCart = (cardDetails) => {
 
  const Title = cardDetails.querySelector("#Title").textContent;
  const Price = cardDetails.querySelector(".discount").textContent;
  const Category = cardDetails.querySelector("#Category").textContent;
  const Color = cardDetails.querySelector("#color").textContent;
  const Image = cardDetails.querySelector("#ImageSrc").src;
  const ProductOriginalPrice =
    cardDetails.querySelector(".original").textContent;

  const RepeatedItem = CartElementTitle.querySelectorAll(".CTitle");
  const cartbox = document.createElement("div");
  CartElementTitle.append(cartbox);
  // Not Repeated Items
  for (let item of RepeatedItem) {
    console.log(item);
    if (item.textContent === Title) {
      alert("This Item Is Already in The Cart");
      return;
    }
  }
  cartbox.classList.add("cart-box");
  cartbox.innerHTML = ` <div class="d-flex gap-3 justify-content-between align-items-center bg-light text-primary mb-3 px-1 rounded-1 py-2 ">
     <span class="CTitle flex-1 fs-6" id="ProductName">${Title}</span>
     <span class="d-none category">${Category}</span>
     <span class="d-none color">${Color}</span>
     <span class="d-none image">${Image}</span>
     <div class="quanityDiv">
     <span class="space numberELE"> 1 </span>
     <button class="border-0 bg-transparent space" id="increament"> + </button>
     <button class="border-0 bg-transparent space" id="decreament"> - </button>
     </div>
     <span class="d-none price">${Price}</span>
     <span class="d-none discount">${ProductOriginalPrice}</span>
     </div>`;

  ProductTitle = cartbox.querySelector("#ProductName").textContent;
  ProductCategory = cartbox.querySelector(".category").textContent;
  ProductColor = cartbox.querySelector(".color").textContent;
  ProductPrice = cartbox.querySelector(".price").textContent.replace("EGP", "");
  ProductDiscount = cartbox
    .querySelector(".discount")
    .textContent.replace("EGP", "");
  ProductImage = cartbox.querySelector(".image").textContent;

  //local storage

  var Storage = JSON.parse(localStorage.getItem("cart"));
  if (Storage == null) {
    Storage = [];
  }
  var data = {
    title: ProductTitle,
    category: ProductCategory,
    color: ProductColor,
    price: ProductPrice,
    image: ProductImage,
    discount: ProductDiscount,
  };
  Storage.push(data);
  localStorage.setItem("cart", JSON.stringify(Storage));

  //Quantity
  cartbox.querySelector(".quanityDiv").addEventListener("click", (event) => {
    const numberBTN = cartbox.querySelector(".numberELE");
    let quantity = numberBTN.textContent;
    console.log(quantity);
    const decreamentBTN = cartbox.querySelector("#decreament");
    if (event.target.id === "decreament" && quantity > 1) {
      quantity--;
      if (quantity === 1) {
        decreamentBTN.style.color = "#999";
      }
    } else {
      if (event.target.id === "increament") {
        quantity++;
        decreamentBTN.style.color = "#333";
      }
    }
    numberBTN.textContent = quantity;
    UpdateTotalPrice();
  });

  const UpdateTotalPrice = () => {
    const budgat = document.querySelector("#TotalPriceOfItems");
    const CartElementTitle = document.getElementById("CartElement");
    const EachCarts = CartElementTitle.querySelectorAll(".cart-box");
    let total = 0;
    EachCarts.forEach((item) => {
      const PriceElement = item.querySelector(".price");
      const quantityNum = item.querySelector(".numberELE");
      const Price = PriceElement.textContent.replace("EGP", "");
      const itemNum = quantityNum.textContent;
      total += Price * itemNum;
    });
    budgat.textContent = `EGP ${total}`;
  };
  UpdateTotalPrice();
  updateCartBadge(1);
};

//CART Badge
let CartItemCount = 0;
const updateCartBadge = (change) => {
  const BadgeElement = document.querySelector(".badgeItem");
  CartItemCount += change;
  if (CartItemCount > 0) {
    BadgeElement.style.display = "block";
    BadgeElement.textContent = CartItemCount;
  } else {
    BadgeElement.classList.add("CartBadgeNum");
  }

 const LogoImgRefresh = document.getElementById("logoIMG")
 console.log(LogoImgRefresh)
 LogoImgRefresh.addEventListener("click", () => {
  var badgeStore = JSON.parse(localStorage.getItem("Badge"));
  if (badgeStore == null) {
    badgeStore = []; 
  }
  var strBadge = { Badge: CartItemCount};
  console.log(strBadge)
  badgeStore.push(strBadge);
  localStorage.setItem("Badge", JSON.stringify(badgeStore)); 
  let MYBadge = JSON.parse(localStorage.getItem("Badge"));
  MYBadge.Map((item) => {
     BadgeElement.textContent = item.Badge;
  })
 


 })
  

};





  
   