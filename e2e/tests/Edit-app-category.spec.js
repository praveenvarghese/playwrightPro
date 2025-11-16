import { test } from "../tests/fixtures/baseTest.js";
import { retryExpect } from "../utils/retryExpect.js";

//const test = baseTest.extend({ skipCleanup: true });

test("User can edit an app category", async ({
  categoryName,
  newCategoryName,
  applicationsPage,
}) => {
  // Step 1: Create category
  await applicationsPage.createCategory(categoryName);

  // Step 2: Edit the category
  await applicationsPage.editCategory(categoryName, newCategoryName);

  // Step 3: Verify updated category name is visible
  await retryExpect(() =>
    applicationsPage.isCategoryPresent(newCategoryName)
  ).toBe(true);

  // Step 4: Delete category
  await applicationsPage.deleteCategory(newCategoryName);

  // Step 5: Verify category is gone
  await retryExpect(() =>
    applicationsPage.isCategoryPresent(newCategoryName)
  ).toBe(false);
});
