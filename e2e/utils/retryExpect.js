import { expect as playwrightExpect } from "@playwright/test";

export function retryExpect(actualValueGetter, maxRetries = 3, delay = 1500) {
	return new Proxy(playwrightExpect(null), {
		get(target, methodName) {
			return async (...args) => {
				let lastError;
				for (let attempt = 1; attempt <= maxRetries; attempt++) {
					try {
						const actual = await Promise.resolve(actualValueGetter()); // Call the function to get the value
						console.log(`Retry ${attempt}: Resolved value:`, actual); // Log resolved value

						// Dynamically invoke the Playwright assertion method
						await playwrightExpect(actual)[methodName](...args);

						console.log(`Assertion passed on retry ${attempt}`);
						return; // Exit on success
					} catch (error) {
						lastError = error;
						console.warn(
							`Retry ${attempt}/${maxRetries} failed for ${methodName}. Error: ${error.message}`
						);
						if (attempt < maxRetries) {
							await new Promise((res) => setTimeout(res, delay)); // Wait before retrying
						}
					}
				}
				throw lastError; // Throw the last error if retries are exhausted
			};
		},
	});
}

export default { retryExpect };
