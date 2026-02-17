const buttonAll = document.querySelectorAll('.buttonSall');
const countAllCard = document.getElementById('countsAllCard');
// const quantity = document.getElementById('quantity');

let counts = 0;
const storeAll = [];

buttonAll.forEach(e => {
  e.addEventListener('click', () => {
    counts++;
    // e.disabled = true;
    countAllCard.innerText = counts;

    // title and price store object
    const productName = document.querySelector('.productName').innerText;
    const productPriceText = document.querySelector('.prices').innerText;
    const price = parseFloat(productPriceText.replace('$', ''));

    // store product name.
    const product = {
      productName: productName,
      price: price,
      quantity: 1,
    };
    // console.log(product);

    addToCard(product);
  });
});

const addToCard = function (product) {
  const existingItem = storeAll.findIndex(
    item => item.productName === product.productName,
  );

  if (existingItem >= 0) {
    storeAll[existingItem].quantity += 1;
  } else {
    storeAll.push(product);
  }
  console.log(storeAll);
};

// console.log(storeAll);
// const updateCards = function () {
//   console.log();
// }
