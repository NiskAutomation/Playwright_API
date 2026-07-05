import { test, expect } from '@playwright/test';

test('Delete Example', async function ({ request }) {
    const authData = {
        "username": "admin",
        "password": "password123"
    }
    const response = await request.post('https://restful-booker.herokuapp.com/auth', { headers: { "Content-Type": "application/json" }, data: authData })
    const responseJson = await response.json();
    const authToken = responseJson.token;
    console.log('Token is ' + authToken);

    const newBookingData = {
        "firstname": "NiskAPITest",
        "lastname": "QA",
        "totalprice": 2764286,
        "depositpaid": true,
        "bookingdates": {
            "checkin": "2026-01-01",
            "checkout": "2026-02-01"
        },
        "additionalneeds": "Breakfast"
    }

    const newBookingResponse = await request.post('https://restful-booker.herokuapp.com/booking', { headers: { "Content-Type": "application/json" }, data: newBookingData });
    const newBookingResponseJson = await newBookingResponse.json();
    const bookingID = newBookingResponseJson.bookingid;
    console.log(newBookingResponseJson);
    console.log('New Booking id ' + bookingID);

        console.log(`******************************************************`)

    const deleteResponse = await request.delete(`https://restful-booker.herokuapp.com/booking/${bookingID}`, {
        headers: {
            "Content-Type": "application/json",
            "Cookie": `token=${authToken}`
        }
    });
    console.log(deleteResponse.status());
    console.log(deleteResponse.statusText());
    expect(deleteResponse.status()).toBe(201);
    expect(deleteResponse.statusText()).toBe('Created');


    console.log(`******************************************************`)


    const getResponse = await request.get(`https://restful-booker.herokuapp.com/booking/${bookingID}`)
    console.log(getResponse.status());
    console.log(getResponse.statusText());
    expect(getResponse.status()).toBe(404);
    expect(getResponse.statusText()).toBe('Not Found')
});
