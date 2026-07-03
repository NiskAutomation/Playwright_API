import { test, expect } from '@playwright/test';

test('Post call example with token', async function name({ request }) {

    const authdata = {
        "username": "admin",
        "password": "password123"
    }
    const postResponse = await request.post('https://restful-booker.herokuapp.com/auth', { headers: { "Content-Type": "application/json" }, data: authdata });
    console.log(postResponse.status());
    const responseData = await postResponse.json();
    expect(responseData.token).not.toBeNull;
    console.log(responseData)

})

test('Post call example with token and booking Id', async function name({ request }) {

    const bookingData = {
        "firstname": "Nishikant",
        "lastname": "Pradhan",
        "totalprice": 1001,
        "depositpaid": true,
        "bookingdates": {
            "checkin": "2026-01-01",
            "checkout": "2026-02-01"
        },
        "additionalneeds": "Breakfast"
    }
    const postResponse = await request.post('https://restful-booker.herokuapp.com/booking', { headers: { "Content-Type": "application/json" }, data: bookingData });
    console.log(postResponse.status());
    const responseData = await postResponse.json();
    // expect(responseData.token).not.toBeNull;
    console.log(responseData)
    console.log(responseData.bookingid)
    expect(responseData.bookingid).not.toBeNull();
    expect(responseData.booking.firstname).toBe(bookingData.firstname)
    expect(responseData.booking.lastname).toBe(bookingData.lastname);
    
})

