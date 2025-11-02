// Fonction principale
document.addEventListener("DOMContentLoaded", function () {
  const plusButtons = document.querySelectorAll(".plus");
  const minusButtons = document.querySelectorAll(".minus");
  const deleteButtons = document.querySelectorAll(".delete");
  const heartButtons = document.querySelectorAll(".heart");
  const totalPriceElement = document.getElementById("total-price");

  // Calcul du total initial
  updateTotal();

  // ➕ Bouton PLUS
  plusButtons.forEach((btn) => {
    btn.addEventListener("click", function () {
      const quantityEl = btn.parentElement.querySelector(".quantity-value");
      let quantity = parseInt(quantityEl.textContent);
      quantityEl.textContent = quantity + 1;
      updateTotal();
    });
  });

  // ➖ Bouton MOINS
  minusButtons.forEach((btn) => {
    btn.addEventListener("click", function () {
      const quantityEl = btn.parentElement.querySelector(".quantity-value");
      let quantity = parseInt(quantityEl.textContent);
      if (quantity > 1) {
        quantityEl.textContent = quantity - 1;
        updateTotal();
      }
    });
  });

  // 🗑️ Supprimer un article
  deleteButtons.forEach((btn) => {
    btn.addEventListener("click", function () {
      const item = btn.closest(".cart-item");
      item.remove();
      updateTotal();
    });
  });

  // ❤️ Aimer un article
  heartButtons.forEach((btn) => {
    btn.addEventListener("click", function () {
      btn.classList.toggle("liked");
    });
  });

  // 💰 Fonction pour recalculer le total
  function updateTotal() {
    const items = document.querySelectorAll(".cart-item");
    let total = 0;

    items.forEach((item) => {
      const price = parseFloat(item.querySelector(".item-price").textContent);
      const quantity = parseInt(
        item.querySelector(".quantity-value").textContent
      );
      total += price * quantity;
    });

    totalPriceElement.textContent = total.toFixed(2);
  }
});
