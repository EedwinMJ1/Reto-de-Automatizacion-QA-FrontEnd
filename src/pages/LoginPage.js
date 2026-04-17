class LoginPage {
  constructor(page) {
    this.page = page;
    this.usuario = '#user-name';
    this.contrasena = '#password';
    this.btn = '#login-button';
    this.mensajeError = '//*[@data-test="error"]';
  }

  async getWebLogin() {
    await this.page.goto('https://www.saucedemo.com/');
  }

  async login(user, pass) {
    await this.page.fill(this.usuario, user);
    await this.page.fill(this.contrasena, pass);
    await this.page.click(this.btn);
  }

  async getMensajeErrorLogin() {
    return await this.page.textContent(this.mensajeError);
  }
}

module.exports = LoginPage;