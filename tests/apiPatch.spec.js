import { test } from "@playwright/test";
const inputdata = require('../input.json')


test("PATCH Method", async ({request}) => {
    const response = await request.patch("https://restful-booker.herokuapp.com/booking/5", {
        headers: {
            Authorization:"Basic YWRtaW46cGFzc3dvcmQxMjM="
        },
        data: {
           firstname: 'Nikhil',
            lastname: 'Reddyyy',
            bookingdates: { checkin: '2003-04-25', checkout: '2003-04-29' },
        }
    });
    console.log(await response.json());
})

test.only("PATCH Method using json file", async ({request}) => {
    const response = await request.patch("https://restful-booker.herokuapp.com/booking/3532", {
        headers: inputdata.enc,
        data: inputdata.patchdata
    });
    console.log(await response.json());
})
