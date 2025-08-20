import { test, expect } from '@playwright/test';

// Get the data using Path Parameters 
test('Get Data using id', async ({ request }) => {
    const response = await request.get('https://restful-booker.herokuapp.com/booking/5', {
        headers: {
            Accept: "application/json"
        }
    })

    const jsonFile = await response.json();

    // Printing the booking details with booking id 5
    console.log(jsonFile)

    // Adding assertions 
    await expect(response.status()).toBe(200)

    await expect(response.ok()).toBeTruthy()
})

test('Get Data using query params', async ({ request }) => {
    const response = await request.get('https://restful-booker.herokuapp.com/booking?firstname=Mark&&lastname=Jones')
    // Printing the booking details with query parameters 
    console.log(await response.json())
})

test('Getting using query parameters in another way', async ({ request }) => {
    const response = await request.get('https://restful-booker.herokuapp.com/booking', {
        params: {
            firstname: 'Mark',
            lastname: 'Brown'
        }
    })
    console.log(await response.json())
    await expect(response.status()).toBe(200)
})

test.only('Get Data using path params ', async ({ request }) => {
    const response = await request.get('https://restful-booker.herokuapp.com/booking/4569')
    // Printing the booking details with query parameters 
    console.log(await response.json())
    await expect(response.status()).toBe(200)
})