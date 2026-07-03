import { test, expect } from '@playwright/test';
import { exec } from 'node:child_process';

test('PUT Example', async function ({ request }) {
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
    console.log('New Booking id ' + bookingID)

    const UpdateBookingData = {
        "firstname": "NishikantPradhanAPITest",
        "lastname": "QA API Test",
        "totalprice": 2000,
        "depositpaid": false,
        "bookingdates": {
            "checkin": "2026-01-01",
            "checkout": "2026-03-01"
        },
        "additionalneeds": "Dinner"
    }


    const updateBookingResponse = await request.put('https://restful-booker.herokuapp.com/booking/' + bookingID, {
        headers: {
            "Content-Type": "application/json",
            "Accept": "application/json",
            "Cookie": "token=" + authToken
        },
        data: UpdateBookingData
    });

    console.log(await updateBookingResponse.json());
    expect(updateBookingResponse.status()).toBe(200);

    //verify price updated or not
    expect
    //Veridy additional needs updated to dinner
});
