import { expect, test } from "@playwright/test";
const inputdata = require('../input.json')

test("DELETE Method", async ({request}) => {
    const response = await request.delete("https://restful-booker.herokuapp.com/booking/2", {
        headers: {
            Authorization:"Basic YWRtaW46cGFzc3dvcmQxMjM="
        },
    });
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(201);
})

test.only("DELETE Method using json file", async ({request}) => {
    const response = await request.delete("https://restful-booker.herokuapp.com/booking/5", {
        headers: inputdata.enc
    });
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(201);
})