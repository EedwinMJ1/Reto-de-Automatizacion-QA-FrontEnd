class CartPage {
  constructor(page) {
    this.page = page;
    this.btnContinue = '#checkout';
  }

  async goWebCheckout() {
    await this.page.click(this.btnContinue);
  }

  async getProductName(prod) {
    const locator = this.page.locator('.inventory_item_name', {
    hasText: prod
  });

  const count = await locator.count();

  if (count === 0) {
    return null;
  }

  return prod
}

}
module.exports = CartPage;