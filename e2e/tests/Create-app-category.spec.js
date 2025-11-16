import { test } from "../tests/fixtures/baseTest.js";
import { retryExpect } from "../utils/retryExpect.js";

//const test = baseTest.extend({ skipCleanup: true });

test("User can create a new app category", async ({
  categoryName,
  applicationsPage,
}) => {
  // Step 1: Create category
  await applicationsPage.createCategory(categoryName);

  // Step 2: Verify category is present
  await retryExpect(() =>
    applicationsPage.isCategoryPresent(categoryName)
  ).toBe(true);

  // Step 3: Delete category
  await applicationsPage.deleteCategory(categoryName);

  // Step 4: Verify category is gone
  await retryExpect(() =>
    applicationsPage.isCategoryPresent(categoryName)
  ).toBe(false);
});
