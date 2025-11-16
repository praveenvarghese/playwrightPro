import { test } from "../tests/fixtures/baseTest.js";
import { retryExpect } from "../utils/retryExpect.js";

//const test = baseTest.extend({ skipCleanup: true });

test("User can delete a category", async ({
  page,
  categoryName,
  applicationsPage,
  editApplicationPage,
}) => {
  const appName = "Islands";

  // Step 1: Setup - Create a category first
  await applicationsPage.createCategory(categoryName);

  // Step 2: Setup - Assign category to an app
  await applicationsPage.openEditApp(appName);
  await retryExpect(() =>
    page.getByText("Islands (version 1.0)")
  ).toBeVisible();
  await editApplicationPage.assignAppCategory(categoryName);

  // Step 3: Wait until redirected to Applications page
  //await retryExpect(() => page).toHaveURL(/\/applications(\/)?$/);
  await page.waitForTimeout(1000);

  // Step 4: Verify category assignment
  await retryExpect(() =>
    applicationsPage.isAppPresent(categoryName, "Islands")
  ).toBe(true);

  // Step 5: Delete category
  await applicationsPage.deleteCategory(categoryName);

  // Step 6: Verify category is removed
  await retryExpect(() =>
    applicationsPage.isCategoryPresent(categoryName)
  ).toBe(false);

  // Step 7: Verify app is moved to 'Other' category
  await retryExpect(() => applicationsPage.isAppPresent("Other", appName)).toBe(
    true
  );
});
