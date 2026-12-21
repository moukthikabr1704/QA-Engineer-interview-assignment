import { Page, Locator, expect } from '@playwright/test';

export class CartPage {
  private readonly items: Locator;
  private readonly checkoutButton: Locator;
  private readonly continueShoppingButton: Locator;

  constructor(private readonly page: Page) {
    this.items = page.getByTestId('inventory-item');
    this.checkoutButton = page.getByTestId('checkout');
    this.continueShoppingButton = page.getByTestId('continue-shopping');
  }

  async continueShopping(): Promise<void> {
    await this.continueShoppingButton.click();
  }

  async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/cart\.html/);
  }

  async getItemNames(): Promise<string[]> {
    return (await this.page.getByTestId('inventory-item-name').allInnerTexts()).map((n) => n.trim());
  }

  async expectItems(expected: string[]): Promise<void> {
    await expect.poll(() => this.getItemNames()).toEqual(expected);
  }

  async expectEmpty(): Promise<void> {
    await expect(this.items).toHaveCount(0);
  }

  async removeItem(name: string): Promise<void> {
    const item = this.items.filter({ has: this.page.getByTestId('inventory-item-name').getByText(name, { exact: true }) });
    await item.getByRole('button', { name: 'Remove' }).click();
  }

  async checkout(): Promise<void> {
    await this.checkoutButton.click();
  }
}
