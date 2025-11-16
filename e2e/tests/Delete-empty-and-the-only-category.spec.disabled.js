import { test } from "./fixtures/baseTest.js";

const testCase = {
	environment: "ROOT",
	categoryToDelete: "category 1",
};

test("Delete empty and the only category", async ({ applicationsPage }) => {
	await applicationsPage.deleteCategory(testCase.categoryToDelete);
	await applicationsPage.verifyOtherCategoryNotDisplayed();
});
