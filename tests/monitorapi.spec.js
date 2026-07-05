import { expect, test } from '@playwright/test';

test('Check API Health', async function ({ request }) {

    test.setTimeout(0)
    while (true) {
        const startTime = Date.now();
        const response = await request.get('https://restful-booker.herokuapp.com/ping');
        const endTime = Date.now();

        const duration = endTime - startTime;
        if (duration > 2000) {
            throw new Error(`API response is slow ${duration}`)

        } else {
            console.log(`Total duration for the response is ${duration}`)
        }

        const status = response.status();
        console.log(`Respose Code from API ${status}`);
        expect(status).toBe(201);

    }
});
