import { test } from "../tests/fixtures/baseTest.js";
import { retryExpect } from "../utils/retryExpect.js";

const testCase = {
	expected: {
		applicationUrl: "https://trusha.aimms.cloud/applications",
	},
};

test("New category button is available for Admin", async ({ page, applicationsPage }) => {
	// Step 1: Verify user is on applications page
	//await retryExpect(() => page).toHaveURL(testCase.expected.applicationUrl);

	// Step 2: Verify New category button is visible
	await retryExpect(() => applicationsPage.isNewCategoryButtonPresent()).toBe(true);
});
