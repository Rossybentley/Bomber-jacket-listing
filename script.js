"use strict ";
// Toggle Description
const toggleBtn = document.querySelector(".toggle-desc");
const descText = document.querySelector(".desc-text");

let expanded = false;
toggleBtn.addEventListener("click", () => {
  if (!expanded) {
    descText.classList.remove("short");
    toggleBtn.textContent = "Read less";
  } else {
    descText.classList.add("short");
    toggleBtn.textContent = "Read more";
  }
  expanded = !expanded;
});

// Total Price
const quantityInput = document.getElementById("quantity");
const totalDisplay = document.querySelector(".total");
const basePrice = 100;
const shipping = 5;

function updateTotalPrice() {
  const qty = parseInt(quantityInput.value) || 1;
  const total = basePrice * qty + shipping;
  totalDisplay.textContent = `Total: $${total.toFixed(2)}`;
}

quantityInput.addEventListener("input", updateTotalPrice);
updateTotalPrice();

// wishlist button
const wishlistBtn = document.querySelector(".wishlist-btn");
wishlistBtn.addEventListener("click", () => {
  wishlistBtn.classList.toggle("active");
  const icon = wishlistBtn.querySelector("ion-icon");
  icon.setAttribute(
    "name",
    icon.getAttribute("name") === "heart" ? "heart-outline" : "heart"
  );
});
