import { test, expect } from "./fixtures/baseTest.js";

const testCase = {
	expected: {
		categoriesOrder: ["cat2", "Test", "Other"],
	},
};

test("User can see categories sorted correctly", async ({ applicationsPage }) => {
	const categories = await applicationsPage.getCategories(testCase.expected.categoriesOrder);

	expect(categories).toEqual(testCase.expected.categoriesOrder);
});
