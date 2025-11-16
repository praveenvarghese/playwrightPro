import { test } from "../tests/fixtures/baseTest.js";
import { retryExpect } from "../utils/retryExpect.js";

test("User can assign app category to an app", async ({
	page,
	categoryName,
	applicationsPage,
	editApplicationPage,
}) => {
	// Step 1: Setup - create a category first
	await applicationsPage.createCategory(categoryName);

	// Step 2: Open edit page for Islands
	await applicationsPage.openEditApp("Islands");

	// Verify edit page loaded correctly
	await retryExpect(() => page.getByText("Islands (version 1.0)")).toBeVisible();

	// Step 3: Assign category
	await editApplicationPage.assignAppCategory(categoryName);

	// Step 4: Verify category assignment
	await retryExpect(() => applicationsPage.isAppPresent(categoryName, "Islands")).toBe(true);
});
