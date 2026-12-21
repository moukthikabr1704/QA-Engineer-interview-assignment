import { Page, Locator, expect } from '@playwright/test';

export interface Product {
  name: string;
  price: number;
}

export type SortOption = 'az' | 'za' | 'lohi' | 'hilo';

export class InventoryPage {
  private readonly items: Locator;
  private readonly sortSelect: Locator;
  private readonly cartLink: Locator;
  private readonly cartBadge: Locator;
  private readonly menuButton: Locator;
  private readonly logoutLink: Locator;

  constructor(private readonly page: Page) {
    this.items = page.getByTestId('inventory-item');
    this.sortSelect = page.getByTestId('product-sort-container');
    this.cartLink = page.getByTestId('shopping-cart-link');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
    this.menuButton = page.locator('#react-burger-menu-btn');
    this.logoutLink = page.getByTestId('logout-sidebar-link');
  }

  async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/inventory\.html/);
    await expect(this.items.first()).toBeVisible();
  }

  async getProducts(): Promise<Product[]> {
    const count = await this.items.count();
    const products: Product[] = [];
    for (let i = 0; i < count; i++) {
      const item = this.items.nth(i);
      const name = (await item.getByTestId('inventory-item-name').innerText()).trim();
      const priceText = await item.getByTestId('inventory-item-price').innerText();
      products.push({ name, price: parsePrice(priceText) });
    }
    return products;
  }

  async getCheapestProduct(): Promise<Product> {
    const products = await this.getProducts();
    return products.reduce((min, p) => (p.price < min.price ? p : min));
  }

  async getMostExpensiveProduct(): Promise<Product> {
    const products = await this.getProducts();
    return products.reduce((max, p) => (p.price > max.price ? p : max));
  }

  /** Name of the last product as currently displayed. */
  async getLastDisplayedProduct(): Promise<Product> {
    const products = await this.getProducts();
    return products[products.length - 1];
  }

  async sortBy(option: SortOption): Promise<void> {
    await this.sortSelect.selectOption(option);
  }

  private itemByName(name: string): Locator {
    return this.items.filter({ has: this.page.getByTestId('inventory-item-name').getByText(name, { exact: true }) });
  }

  async addToCart(name: string): Promise<void> {
    await this.itemByName(name).getByRole('button', { name: 'Add to cart' }).click();
  }

  async expectCartBadgeCount(count: number): Promise<void> {
    if (count === 0) {
      await expect(this.cartBadge).toBeHidden();
    } else {
      await expect(this.cartBadge).toHaveText(String(count));
    }
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }

  async logout(): Promise<void> {
    await this.menuButton.click();
    await this.logoutLink.click();
  }
}

export function parsePrice(text: string): number {
  const value = Number(text.replace(/[^0-9.]/g, ''));
  if (Number.isNaN(value)) throw new Error(`Cannot parse price from "${text}"`);
  return value;
}
