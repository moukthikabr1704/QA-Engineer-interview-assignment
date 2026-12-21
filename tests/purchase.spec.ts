import { test, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage';
import { InventoryPage } from '../src/pages/InventoryPage';
import { CartPage } from '../src/pages/CartPage';
import { CheckoutPage } from '../src/pages/CheckoutPage';
import { defaultCustomer } from '../src/data/customer';

test('standard user completes a purchase end to end', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventory = new InventoryPage(page);
  const cart = new CartPage(page);
  const checkout = new CheckoutPage(page);

  // 1-2. Read credentials from the login page, then log in
  await loginPage.goto();
  const credentials = await loginPage.readCredentials('standard_user');
  await loginPage.login(credentials);
  await inventory.expectLoaded();

  // 3. Add the most expensive and the cheapest products
  const highest = await inventory.getMostExpensiveProduct();
  const lowest = await inventory.getCheapestProduct();
  await inventory.addToCart(highest.name);
  await inventory.addToCart(lowest.name);
  await inventory.expectCartBadgeCount(2);

  // 4. Remove the most expensive item and verify cart content
  await inventory.openCart();
  await cart.expectLoaded();
  await cart.expectItems([highest.name, lowest.name]);
  await cart.removeItem(highest.name);
  await cart.expectItems([lowest.name]);
  await cart.continueShopping();
  await inventory.expectLoaded();
  await inventory.expectCartBadgeCount(1);

  // 5. Sort by Name (A to Z) and add the last product
  await inventory.sortBy('az');
  const last = await inventory.getLastDisplayedProduct();
  await inventory.addToCart(last.name);
  await inventory.expectCartBadgeCount(2);

  // 6. Go to checkout (the cart lists items in the order they were added)
  await inventory.openCart();
  await cart.expectItems([lowest.name, last.name]);
  await cart.checkout();
  await checkout.fillCustomerInfo(defaultCustomer);
  expect(await checkout.getOverviewItemNames()).toEqual(expect.arrayContaining([lowest.name, last.name]));

  // 7-8. Finish and verify the order is placed
  await checkout.finish();
  await checkout.expectOrderPlaced();

  // 9. Verify the cart is empty
  await inventory.expectCartBadgeCount(0);
  await page.goto('/cart.html');
  await cart.expectEmpty();

  // 10. Log out
  await page.goto('/inventory.html');
  await inventory.logout();
  await expect(page).toHaveURL('/');
  await expect(page.getByTestId('login-button')).toBeVisible();
});
