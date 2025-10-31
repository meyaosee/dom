const buttonMinus = document.querySelectorAll('.minus');
const buttonPlus = document.querySelectorAll('.plus');
const totalSum = document.querySelector('#sum');
const deleteButtons = document.querySelectorAll('.btn-primary');
const quantities = document.querySelectorAll('.x');
const prices = document.querySelectorAll('.price');
const cards = document.querySelectorAll('.card');

function updateTotal() {
  let total = 0;
  prices.forEach((price, i) => {
    total += parseInt(price.textContent) * parseInt(quantities[i].textContent);
  });
  totalSum.textContent = total;
}

buttonMinus.forEach((btn, i) => {
  btn.addEventListener('click', () => {
    let quantity = parseInt(quantities[i].textContent);
    if (quantity > 0) {
      quantities[i].textContent = quantity - 1;
      updateTotal();
    }
  });
});

buttonPlus.forEach((btn, i) => {
  btn.addEventListener('click', () => {
    let quantity = parseInt(quantities[i].textContent);
    quantities[i].textContent = quantity + 1;
    updateTotal();
  });
});

deleteButtons.forEach((btn, i) => {
  btn.addEventListener('click', () => {
    cards[i].remove();
    updateTotal();
  });
});
