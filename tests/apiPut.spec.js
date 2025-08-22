import { test } from "@playwright/test";

const inputdata = require('../input.json')


test("PUT Method", async ({request}) => {
    const response = await request.put("https://restful-booker.herokuapp.com/booking/5", {
        headers: {
            Authorization:"Basic YWRtaW46cGFzc3dvcmQxMjM="
        },
        data: {
            firstname: 'Akhil',
            lastname: 'Reddy',
            totalprice: 643,
            depositpaid: true,
            bookingdates: { checkin: '2016-05-06', checkout: '2024-01-17' },
            additionalneeds: 'lunch'
        }
    });
    console.log(await response.json());
})

test.only("PUT Method using json file", async ({request}) => {
    const response = await request.put("https://restful-booker.herokuapp.com/booking/3532", {
        headers:inputdata.enc,
        data: inputdata.putdata
    });
    console.log(await response.json());
})