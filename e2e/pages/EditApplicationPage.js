export class EditApplicationPage {
	constructor(page) {
		this.page = page;
		this.categoryDropdown = page.getByLabel("App category");
		this.saveButton = page.getByRole("button", { name: /save/i });
	}

	async assignAppCategory(categoryName) {
		// Wait until the App category control is visible (stable indicator the edit page is ready)
		await this.categoryDropdown.waitFor({ state: "visible", timeout: 5000 });

		// Select the category by its label
		await this.categoryDropdown.selectOption({ label: categoryName });

		// Click Save and wait for network + potential redirect
		await Promise.all([this.page.waitForLoadState("networkidle"), this.saveButton.click()]);

		//Wait for redirect back to applications page (if that happens)
		await this.page.waitForURL(/\/applications(\/)?$/, { timeout: 7000 });
	}
}
