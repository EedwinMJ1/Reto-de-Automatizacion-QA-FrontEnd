class ProductsPage {
  constructor(page) {
    this.page = page;
    this.addButtonByProduct = (prod) =>
      `//div[text()="${prod}"]/ancestor::div[@class="inventory_item"]//button`;
    this.cartBadge = '.shopping_cart_badge';
    this.cartIcon = '.shopping_cart_link';
  }

  async addProduct(prod) {
    await this.page.click(this.addButtonByProduct(prod));
  }

  async goWebCarrito() {
    await this.page.click(this.cartIcon);
  }

  async getCartCount() {
    return await this.page.textContent(this.cartBadge);
  }
}

module.exports = ProductsPage;