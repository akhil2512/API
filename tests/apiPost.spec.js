import { test, expect } from '@playwright/test';
const inputdata = require('../input.json')

test('Posting Data ', async ({ request }) => {
    const response = await request.post('https://restful-booker.herokuapp.com/booking', {
        data: {
            "firstname": "Jim",
            "lastname": "Brown",
            "totalprice": 111,
            "depositpaid": true,
            "bookingdates": {
                "checkin": "2018-01-01",
                "checkout": "2019-01-01"
            },
            "additionalneeds": "Breakfast"
        }
    })
    const responseJson = await response.json();
    console.log(responseJson);

    await expect(response.status()).toBe(200)

})

test.only('Posting Data using json file', async ({ request }) => {
    const response = await request.post('https://restful-booker.herokuapp.com/booking', {
        data: inputdata.postdata
    })
    const responseJson = await response.json();
    console.log(responseJson);

    await expect(response.status()).toBe(200)

})

