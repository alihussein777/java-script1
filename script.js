

const myCheckBOx = document.getElementById("myCheckBox");
const VisaBtn = document.getElementById("VisaBtn");
const masterCard = document.getElementById("masterCard");
const payPalBtn = document.getElementById("payPalBtn");
const mySubimt = document.getElementById("mySubimt");
const subResult = document.getElementById("subResult");
const paymentResult = document.getElementById("paymentResult");

mySubimt.onclick = function () {
  if (myCheckBOx.checked) {
    subResult.textContent = `You are subscribed`;
  } else {
    subResult.textContent = `You are NOT subscribed!`;
  }
  if (VisaBtn.checked) {
    paymentResult.textContent = `You are paying with Visa`;
  } else if (masterCard.checked) {
    paymentResult.textContent = `You are paying with masterCard`;
  } else if (payPalBtn.checked) {
    paymentResult.textContent = `You are paying with payPalBtn`;
  } else {
    paymentResult.textContent = `You must select a payment type`;
  }
};
