Feature: SauceDemo purchase flow
  As a shopper
  I want to log in, pick products and check out
  So that I can place an order

  Background:
    Given the user is on the SauceDemo login page

  @positive
  Scenario: TC-01 Standard user completes a purchase of one product
    Given the user logs in with a valid standard user
    And the Products page is displayed
    When the user adds "Sauce Labs Backpack" to the cart
    And the user opens the cart
    Then the cart contains only "Sauce Labs Backpack"
    When the user clicks "Checkout"
    And the user enters first name "Jane", last name "Tester" and postal code "12345"
    And the user clicks "Continue"
    Then the order overview lists "Sauce Labs Backpack" with item total "$29.99"
    When the user clicks "Finish"
    Then the confirmation page shows "Thank you for your order!"
    And the cart badge is no longer displayed
    When the user logs out from the menu
    Then the login page is displayed

  @negative
  Scenario: TC-02 Locked-out user cannot log in
    When the user logs in with username "locked_out_user" and the valid password
    Then the user stays on the login page
    And the error message "Epic sadface: Sorry, this user has been locked out." is displayed

  @negative
  Scenario: TC-03 Checkout is blocked when required customer information is missing
    Given the user logs in with a valid standard user
    And the user has added "Sauce Labs Bike Light" to the cart
    And the user is on the "Checkout: Your Information" page
    When the user enters first name "Jane" and postal code "12345" but leaves last name empty
    And the user clicks "Continue"
    Then the user stays on the "Checkout: Your Information" page
    And the error message "Error: Last Name is required" is displayed
    And no order is created

  @edge
  Scenario: TC-04 Cart contents persist after logout and login, and an item can be removed
    Given the user logs in with a valid standard user
    And the user has added "Sauce Labs Backpack" and "Sauce Labs Onesie" to the cart
    When the user logs out from the menu
    And the user logs in with a valid standard user
    Then the cart badge shows "2"
    When the user opens the cart
    And the user removes "Sauce Labs Backpack"
    Then the cart contains only "Sauce Labs Onesie"
    And the cart badge shows "1"
