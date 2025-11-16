// pages/LoginPage
export class LoginPage {
  constructor(page) { this.page = page; }
  async login(username, password) {
    await this.page.getByLabel('Environment').selectOption('ROOT');
    await this.page.getByRole('textbox', { name: 'Username' }).fill(username);
    await this.page.getByRole('textbox', { name: 'Password' }).fill(password);
    await this.page.getByRole('button', { name: 'Login' }).click();
  }
}