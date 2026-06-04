function searchProduct(){

let input =
document.getElementById("searchInput")
.value.toLowerCase();

let products =
document.querySelectorAll(".product-card");

products.forEach(product=>{

let title =
product.querySelector("h3")
.innerText.toLowerCase();

if(title.includes(input)){
product.style.display="block";
}
else{
product.style.display="none";
}

});

}