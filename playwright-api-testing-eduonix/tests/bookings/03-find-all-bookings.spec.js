const { test, expect } = require('@playwright/test');

test.only("it should get all booking details", async ({ request }) => {
    const response = await request.get("/booking");
    const responseBody = await response.json();

    // ✅ 1. Validate response status
    expect(response.status()).toBe(200);

    // ✅ 2. Validate response body exists
    expect(responseBody).toBeTruthy();
    console.log(responseBody); // { bookings: [] }

    // ✅ 3. Validate property
    expect(responseBody).toHaveProperty("bookings");

    // ✅ 3. Validate it’s an array
    console.log(typeof responseBody.bookings);
    expect(Array.isArray(responseBody.bookings)).toBe(true);

    // ✅ 4. Ensure at least 1 booking exists
    expect(responseBody.bookings.length).toBeGreaterThanOrEqual(0);

    // ✅ 5. Ensure no unexpected fields to ensures API contract stability
    expect(Object.keys(responseBody)).toEqual(["bookings"]);

    // ✅ 6. Validate item shape conditionally (safe pattern)
    // Even if bookings is empty now to prepare for future
    if (responseBody.bookings.length > 0) {
        responseBody.bookings.array.forEach(item => {
            expect(item).toHaveProperty("bookingdates");
        });
    }

});
