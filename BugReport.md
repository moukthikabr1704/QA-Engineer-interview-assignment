# Bug Report

## Title
"Add to cart" button does nothing for 3 products on the Products page (`problem_user`)

## Environment
- URL: https://www.saucedemo.com/
- Browser / version: <fill in, e.g. Chrome 1xx>
- OS: Windows 10 Pro
- User: `problem_user` (password from the login page)
- Date tested: 2026-12-21

## Preconditions
- Logged in as `problem_user`.
- Cart is empty.

## Steps to reproduce
1. Open https://www.saucedemo.com/ and log in as `problem_user`.
2. On the Products page, click **Add to cart** on **Sauce Labs Bolt T-Shirt**.
3. Repeat for **Sauce Labs Fleece Jacket** and **Test.allTheThings() T-Shirt (Red)**.
4. Observe the button and the cart icon, then open the cart.

## Expected result
Each click changes the button to **Remove**, increases the cart badge by 1, and the product appears in the cart.

## Actual result
Clicking **Add to cart** on the 3 products has no visible effect: the button stays **Add to cart** and the cart badge does not change. <Confirm: cart stays empty when opened. Add any console error you saw.>

## Reproducibility
<e.g. 3/3 attempts, fresh login each time, same 3 products every time>

## Evidence
<Screenshot or screen recording of the click and the unchanged badge. Console screenshot if there is an error.>

## Severity
**High**: customers cannot buy these 3 products, which blocks the core purchase flow for part of the catalogue. There is no error message, so users are not told why.

## Priority
**P2**: <adjust>. The rest of the catalogue can still be bought, and `standard_user` is not affected (verified with the same 3 products). It should be fixed in the next release because it directly loses sales.

## Notes
- Control test: with `standard_user`, adding the same 3 products works as expected, so the defect is specific to `problem_user`.
- Scope: <state whether it also fails on the product detail page; not yet checked>.
- Workaround: <none found / e.g. adding from the product detail page works or not>.
