const createBtn = document.querySelector("#create");
const openForm = document.querySelector(".form");
const closeBtn = document.querySelector("#close");
const form = document.querySelector("form");
const productsDiv = document.querySelector(".products");
var productArr = JSON.parse(localStorage.getItem('products')) || [];
var updateIndex = null;
const userInterface = () => {
  productsDiv.innerHTML = "";
  productArr.forEach((elem, index) => {
    productsDiv.innerHTML += `
          <div class="products-card">
                <div class="img">
                    <img src="${elem.productURL}" alt="">
                </div>
                <div class="text">
                    <h3>${elem.productName}</h3>
                    <p>${elem.productDescription}</p>
                    <p>${elem.productPrice}</p>
                </div>
                <div class="btns">
                    <button onclick="updateProduct('${elem.productName}')" id="update">Update</button>
                    <button onclick="deleteProduct(${index})" id="delete">Delete</button>
                </div>
          </div>
        `;
  });
};

userInterface();

createBtn.addEventListener("click", () => {
  openForm.style.display = "flex";
});
closeBtn.addEventListener("click", () => {
  openForm.style.display = "none";
});
form.addEventListener("submit", (event) => {
  event.preventDefault();
  let productName = event.target[0].value;
  let productDescription = event.target[1].value;
  let productPrice = event.target[2].value;
  let productURL = event.target[3].value;

  if (
    productName.trim() === "" ||
    productDescription.trim() === "" ||
    productPrice.trim() === "" ||
    productURL === ""
  ) {
    alert("Please fill all the requirements");
    return;
  }
  let productObject = {
    productName,
    productDescription,
    productPrice,
    productURL,
  };

  if(updateIndex !== null){
    productArr[updateIndex] = productObject;
    updateIndex = null;
    localStorage.setItem('products', JSON.stringify(productArr));
  }else{
    productArr.push(productObject);
    localStorage.setItem('products', JSON.stringify(productArr));
  }

  // productArr.push(productObject);
  userInterface();
  console.log(productArr);
  form.reset();
  openForm.style.display = "none";
});

const updateProduct = (name) => {
  openForm.style.display = "flex";
  let product = productArr.find((elem) => elem.productName === name);
  updateIndex = productArr.findIndex((elem) => elem.productName === name); 
  form[0].value = product.productName;
  form[1].value = product.productDescription;
  form[2].value = product.productPrice;
  form[3].value = product.productURL;
}

const deleteProduct = (index) => {
  productArr.splice(index, 1);
  localStorage.setItem("products", JSON.stringify(productArr));
  userInterface();
}
