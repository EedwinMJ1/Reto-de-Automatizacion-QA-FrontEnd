const { Given, When, Then } = require('@cucumber/cucumber');
const LoginPage = require('../pages/LoginPage');
const assert = require('assert');

Given('que me encuentro en el login', async function () {
  this.loginPage = new LoginPage(this.page);
  await this.loginPage.getWebLogin();
});

When('ingreso usuario {string} y contraseña {string}', async function (user, pass) {
  await this.loginPage.login(user, pass);
});

Then('debería ver la página de productos', async function () {
  await this.page.waitForSelector('.inventory_list');
});


Then('debería ver mensaje de usuario bloqueado', async function () {
  const error = await this.loginPage.getMensajeErrorLogin();
  assert.strictEqual(error, 'Epic sadface: Sorry, this user has been locked out.', 'Usuario no bloqueado');
});