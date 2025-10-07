document.getElementById("year").textContent = new Date().getFullYear();
document.querySelectorAll(".add-cart").forEach(btn => {
  btn.addEventListener("click", () => {
    alert("Ürün sepete eklendi!");
  });
});