// pages/ApplicationsPage
import { expect } from "@playwright/test";

export class ApplicationsPage {
  constructor(page) {
    this.page = page;

    // Define locators here
    this.newCategoryButton = page.getByRole("button", { name: "New category" });
    this.categoryNameInput = page.getByPlaceholder("New Category");
    this.saveButton = page.getByRole("button", { name: "Save" });
    this.categoryNameLabel = page.locator(".application-category__name-label");
    this.editCategoryButton = page.getByRole("button", { name: "edit Edit" });
  }

  // Create a new category with the given name
  async createCategory(categoryName) {
    await this.newCategoryButton.click();
    await this.categoryNameInput.fill(categoryName);
    await this.saveButton.click();
  }

  async editCategory(categoryName, newCategoryName) {
    // Hover over the category heading to open it
    await this.page.getByRole("heading", { name: categoryName }).hover();
    await this.page.getByRole("heading", { name: categoryName }).click();
    // Click the edit button
    await this.editCategoryButton.click();
    // Replace old name with new one
    await this.categoryNameInput.fill(newCategoryName);
    // Save the changes
    await this.saveButton.click();
  }

  async openEditApp(appName) {
    await this.page.getByRole("heading", { name: appName }).click();
    await this.page.getByRole("button", { name: "more_vert" }).click();
    await this.page.getByRole("menuitem", { name: "edit Edit" }).click();
  }

  // --- State verification methods (return boolean) ---

  async isCategoryPresent(categoryName) {
    const locator = this.page.locator(".application-category__name-label", {
      hasText: categoryName,
    });
    return await locator.isVisible();
  }

  async isAppPresent(categoryName, appName) {
    const categoryContainer = this.page
      .locator(".applications-list__category")
      .filter({
        has: this.page.locator(".application-category__name-label", {
          hasText: categoryName,
        }),
      });
    const appLocator = categoryContainer.locator(
      ".application__name-and-version",
      { hasText: appName }
    );
    return await appLocator.isVisible();
  }

  async isNewCategoryButtonPresent() {
    return await this.newCategoryButton.isVisible();
  }

  async verifyApplicationsPage(expectedUrl) {
    await expect(this.page).toHaveURL(expectedUrl);
  }

  async deleteCategory(categoryToDelete) {
    // Hover over the category heading
    const categoryHeading = this.page.getByRole("heading", {
      name: categoryToDelete,
    });
    await categoryHeading.hover();

    await this.page
      .locator(".application-category__buttons")
      .getByRole("button", { name: "Delete" })
      .click();

    // Confirm deletion
    await this.page
      .locator("#delete-app-category")
      .getByRole("button", { name: "Delete" })
      .click();
  }
}
