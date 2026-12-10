import test,{ expect } from "@playwright/test";

let latest_token:String;
let sys_id:String;

test.describe.serial("Test to execute the incidents in serial mode", () => {
test("Test to generate bearer report", async ({ request }) => {

   const response = await request.post("https://dev281852.service-now.com/oauth_token.do",{
        headers: {
            "Content-Type": "application/x-www-form-urlencoded",
        },
        form:{
            "client_id":"d06b37a57bd543a4b05f757d9397305b",
            "client_secret":"JjD(+E9BZOyys4[!5gT^XGgExRrb1JoT",
            "username":"admin",
            "password":"Kh*k4y4KoM$P",
            "grant_type":"password"
        }
    });
    const responseBody = await response.json();
    console.log("Response Body:", responseBody);
    latest_token = responseBody.access_token;
    console.log("Token: ", latest_token);
    console.log("Response Status Code: ",response.status());
})

test("Test to create incident", async ({ request }) => {
    const response = await request.post("https://dev281852.service-now.com/api/now/table/incident",{
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${latest_token}`
        },
        data:{
            "short_description":"System Network Issue along with VDI Issue for user ak3010"
        }
    });
    const responseBody = await response.json();
    console.log("Response Body:", responseBody);
    console.log("Response Status Code: ",response.status());
    sys_id = responseBody.result.sys_id;
    console.log("System ID:", sys_id);
});

test("Test to retrieve incident", async ({ request }) => {

    const response = await request.get(`https://dev281852.service-now.com/api/now/table/incident/${sys_id}`, {
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${latest_token}`
        }
    });
const responseBody=await response.json();
console.log(responseBody)
expect(responseBody.result.sys_id).toBe(sys_id);
console.log(response.status());
expect(response.status()).toBe(200);

});

test("Test to update an incident", async({ request })=>{

const response = await request.put(`https://dev281852.service-now.com/api/now/table/incident/${sys_id}`,{
    headers:{
        "Content-Type":"application/json",
        "Authorization":`Bearer ${latest_token}`
    },
    data:{     
        short_description:"System Network Issue along with VDI Issue for user ak3010 has been resolved and Incident can be closed"
    }
});
 expect(response.status()).toBe(200);
const responseBody=await response.json();
const updatedDescription=responseBody.result.short_description;
console.log("The updated desciption is: "+updatedDescription)
expect(updatedDescription).toBe(
            "System Network Issue along with VDI Issue for user ak3010 has been resolved and Incident can be closed"
        );

});
});
