const { Given, When, Then } = require('@cucumber/cucumber');
const ProductoPage = require('../pages/ProductoPage');
const CarritoPage = require('../pages/CarritoPage');
const CheckoutPage = require('../pages/CheckoutPage');



When('completo el checkout con el nombre: {string} Apellido: {string} y Codigo Postal: {string}', async function (nomb, apell, codPos) {
  this.productoPage = new ProductoPage(this.page);
  await this.productoPage.goWebCarrito();

  this.carritoPage = new CarritoPage(this.page);
  await this.carritoPage.goWebCheckout();

  this.checkoutPage = new CheckoutPage(this.page);
  await this.checkoutPage.fillData(nomb, apell, codPos);
  await this.checkoutPage.completePurchase();
});

Then('debería ver la pantalla de confirmación de compra', async function () {
  const text = await this.checkoutPage.getConfirmation();
  if (!text.includes('Thank you')) throw new Error('Compra no completada');
});