class CheckoutPage {
  constructor(page) {
    this.page = page;
    this.firstName = '#first-name';
    this.lastName = '#last-name';
    this.zip = '#postal-code';
    this.continue = '#continue';
    this.finish = '#finish';
    this.confirmation = '.complete-header';
  }

  async fillData(nomb, apell, codPos) {
    await this.page.fill(this.firstName, nomb);
    await this.page.fill(this.lastName, apell);
    await this.page.fill(this.zip, codPos);
  }

  async completePurchase() {
    await this.page.click(this.continue);
    await this.page.click(this.finish);
  }

  async getConfirmation() {
    return await this.page.textContent(this.confirmation);
  }
}

module.exports = CheckoutPage;