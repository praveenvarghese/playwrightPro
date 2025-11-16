//Updated baseTest.js with unique names and cleanup test after each testCase

import { LoginPage } from "../../pages/LoginPage";
import { test as base, expect } from "@playwright/test";
import { ApplicationsPage } from "../../pages/ApplicationsPage";
import { EditApplicationPage } from "../../pages/EditApplicationPage";

const testCase = {
	url: "https://trusha.aimms.cloud/login",
	credentials: {
		username: "admin",
		password: "Admin$admin1234",
	},
};

const test = base.extend({
	// Flag to allow tests to opt-out from automatic cleanup
	skipCleanup: false,

	// Fixture for unique category name per test
	categoryName: async ({ page, skipCleanup }, use) => {
		const name = `cat-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
		await use(name);

		if (skipCleanup) {
			return;
		}

		// Cleanup after test
		const applicationsPage = new ApplicationsPage(page);
		await applicationsPage.deleteCategory(name).catch(() => {}); // ignore if already deleted
	},

	// Fixture for new category name (for edit tests)
	newCategoryName: async ({}, use) => {
		const name = `new-cat-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
		await use(name);
	},

	// Fixture for ApplicationsPage instance
	applicationsPage: async ({ page }, use) => {
		await use(new ApplicationsPage(page));
	},

	editApplicationPage: async ({ page }, use) => {
		await use(new EditApplicationPage(page));
	},

	loginPage: async ({ page }, use) => {
		await use(new LoginPage(page));
	},
});

// Login before each test
test.beforeEach(async ({ page }) => {
	const loginPage = new LoginPage(page);
	await page.goto(testCase.url);
	await loginPage.login(testCase.credentials.username, testCase.credentials.password);
});

export { test, expect };
