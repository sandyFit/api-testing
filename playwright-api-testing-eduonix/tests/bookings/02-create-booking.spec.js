const { faker } = require("@faker-js/faker");
const { test, expect } = require('@playwright/test');

test("it should be able to create a new booking", async ({ request }) => {
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();

    const response = await request.post("/booking", {
        data: {
            firstname: firstName,
            lastname: lastName,
            totalprice: 1113,
            depositpaid: true,
            bookingdates: {
                checkin: "2026-06-01",
                checkout: "2026-06-15"
            },
            additionalneeds: "Lunch"
        }
    });

    // ✅ 1. Validate response staus 200
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);

    // ✅ 2. Validate response body exists
    const body = await response.json();
    expect(body).toBeTruthy();

    // ❌ Never assume API response structure
    // ✅ Always inspect first (console.log / schema check)
    console.log(body);

    // ✅ 3. Check key properties
    expect(body).toHaveProperty("booking");
    expect(body.booking).toHaveProperty("firstname");
    expect(body.booking).toHaveProperty("lastname");
    expect(body.booking).toHaveProperty("totalprice");
    expect(body.booking).toHaveProperty("depositpaid");
    expect(body.booking).toHaveProperty("bookingdates");
    expect(body.booking).toHaveProperty("additionalneeds");

    // ✅ 4. Validate types
    expect(typeof body.booking.bookingdates.checkout).toBe("string");

    // ✅ 5. Validate returned data (VERY important)
    // Make sure the API didn’t ignore or change your input
    expect(body.booking.firstname).toBe(firstName);
    expect(body.booking.lastname).toBe(lastName);
    expect(body.booking.totalprice).toBe(1113);
    expect(body.booking.depositpaid).toBe(true);
    expect(body.booking.bookingdates.checkin).toBe("2026-06-01");
    expect(body.booking.bookingdates.checkout).toBe("2026-06-15");
    expect(body.booking.additionalneeds).toBe("Lunch");

    // ✅ 6. Optional: validate headers
    expect(response.headers()["content-type"]).toContain("application/json");

});
