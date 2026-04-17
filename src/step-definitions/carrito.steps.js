const { Given, When, Then } = require('@cucumber/cucumber');
const LoginPage = require('../pages/LoginPage');
const ProductoPage = require('../pages/ProductoPage');
const CarritoPage = require('../pages/CarritoPage');
const assert = require('assert');

Given('que inicio sesión con {string} y {string}', async function (user, pass) {
  this.loginPage = new LoginPage(this.page);
  await this.loginPage.getWebLogin();
  await this.loginPage.login(user, pass);
});

When('agrego el producto {string} al carrito', async function (producto) {
  this.productoPage = new ProductoPage(this.page);
  await this.productoPage.addProduct(producto);
});

When('navego al carrito', async function () {
  await this.productoPage.goWebCarrito();
});

Then('el carrito debería tener 1 producto', async function () {
  const count = await this.productoPage.getCartCount();
  assert.strictEqual(count.trim(), '1', 'El carrito no tiene 1 producto');
});

Then('debería ver el producto {string} en el carrito', async function (producto) {
    this.carritoPage = new CarritoPage(this.page);
    const prod = await this.carritoPage.getProductName(producto);
    assert.strictEqual(prod.trim(), producto, 'Producto No Encontrado');
});