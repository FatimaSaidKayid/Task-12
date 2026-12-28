var allProducts = document.querySelectorAll(".continer-products .product .fa-plus")
var content = document.querySelector("#content")
var btn = document.querySelector("#showPrice")
var totalPriceDiv = document.querySelector("#totalPrice")
var totalPriceValue = 0

allProducts.forEach(function (item) {
    item.onclick = function () {

        var productDiv = item.closest(".product")
        var price = +(productDiv.querySelector(".product-price").getAttribute("price"))
        var name = productDiv.querySelector(".product-name").textContent

        totalPriceValue += price
        content.innerHTML += name + " - "

        if (content.innerHTML != "") {
            btn.style.display = "inline"
            btn.style.width = "200px"
            btn.style.height = "45px"
            btn.style.backgroundColor = "white"
            btn.style.color = "black"
        }
    }
})

btn.onclick = function () {
    totalPriceDiv.innerHTML = "Total Price: $ " + totalPriceValue
}