import { test, expect } from "playwright/test";


test("API Concept", async ({ request, page }) => {
    const response = await request.post("https://rahulshettyacademy.com/api/ecom/auth/login", {
        data: {
            userEmail: "akhilreddy60602@gmail.com",
            userPassword: "Akhil@2512",
        },
    })

    const responseJson = await response.json();
    const token = responseJson.token;
    console.log(token);

    await page.goto("https://rahulshettyacademy.com/client/#/dashboard/dash");
    await page.evaluate((obj) => { localStorage.setItem('token', obj) }, token);
    await page.reload()
})

test("Heroku", async ({ request, page }) => {
    const response = await request.post("https://restful-booker.herokuapp.com/auth", {
        data: {
            username: "admin",
            password: "password123"
        },
    })

    const responseJson = await response.json();
    const token = responseJson.token;
    console.log(token);

    await expect(response.status()).toBe(200);


})


test.only('Get Data', async ({ request }) => {
    const response = await request.get("https://www.mcom-171.tbe.zeus.fds.com/shop/featured/24seven-comfort-apparel")

    console.log(await response)

})