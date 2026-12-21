import { Page, Locator } from '@playwright/test';

export interface Credentials {
  username: string;
  password: string;
}

export class LoginPage {
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;
  private readonly acceptedUsernames: Locator;
  private readonly acceptedPassword: Locator;

  constructor(private readonly page: Page) {
    this.usernameInput = page.getByTestId('username');
    this.passwordInput = page.getByTestId('password');
    this.loginButton = page.getByTestId('login-button');
    this.acceptedUsernames = page.getByTestId('login-credentials');
    this.acceptedPassword = page.getByTestId('login-password');
  }

  async goto(): Promise<void> {
    await this.page.goto('/');
  }

  /**
   * Credentials can change, so read them from the login page itself
   * instead of hardcoding them. The page lists every accepted username and
   * the shared password.
   */
  async readCredentials(preferredUser = 'standard_user'): Promise<Credentials> {
    const usersText = await this.acceptedUsernames.innerText();
    const passwordText = await this.acceptedPassword.innerText();

    const usernames = usersText
      .split('\n')
      .map((l) => l.trim())
      .filter((l) => /^[a-z_]+$/i.test(l));
    const username = usernames.find((u) => u === preferredUser);
    if (!username) {
      throw new Error(`"${preferredUser}" not listed on login page. Found: ${usernames.join(', ')}`);
    }

    const password = passwordText.split('\n').map((l) => l.trim()).filter(Boolean).pop();
    if (!password) throw new Error('Could not read password from login page');

    return { username, password };
  }

  async login({ username, password }: Credentials): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}
