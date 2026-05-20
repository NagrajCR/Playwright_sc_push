const {test,expect} = require('@playwright/test');
const { request } = require('node:http');
const { afterEach } = require('node:test');
test('Create Post API Post Request using static request body',async({request}) => {
//Create API Post Request
  const hostapiresponse =  await request.post('https://api.restful-api.dev/objects',{
        data:{
           "name": "Nagraj",
            "job": "leader" 
        }

    })

     //Verify Status Code
   //await expect(postapiresponsebody.ok()).toBeTruthy();
   //await expect(postapiresponsebody.stastus()).toBe(200);

   const postapiresponsebody =  await hostapiresponse.json();  //gives api body as the return value
   await console.log(postapiresponsebody);
  
  //Validate JSON API Response
  expect(postapiresponsebody.job).toHaveProperty("name", "Nagraj")

})
test('Request API Testing',async({request}) => {
    const apigetrequest = await request.get('https://api.restful-api.dev/objects/7')
    //Validate status code
   await expect(apigetrequest.status()).toBe(200);
   await expect(apigetrequest.ok()).toBeTruthy();
    await console.log(apigetrequest);
   
    //Validate text 
     const text = await apigetrequest.text();
    await expect(text).toContain("Apple MacBook Pro 16");
    const apigetrequestjsonbody = await apigetrequest.json();
    console.log(apigetrequestjsonbody);
    //Validate JSON API response
    await expect(apigetrequestjsonbody.data).toHaveProperty("year",2019);
    await expect(apigetrequestjsonbody.data).toHaveProperty("price",1849.99);
    //Validate nested object

})
test.only('Raghav pal post request',async({request}) => {
    const apipostrequest = await request.post('https://api.restful-api.dev/objects',
        {
   "name": "Apple MacBook Pro 16",
   "data": {
      "year": 2019,
      "price": 1849.99,
      "CPU model": "Intel Core i9",
      "Hard disk size": "1 TB"
   }
})
   await console.log(apipostrequest);    
   await expect(apipostrequest.status()).toBe(200);
   await expect(apipostrequest.ok()).toBeTruthy();
   const text = await apipostrequest.text();
   await expect(text).toContain("name");
   const apipostrequestbody = await apipostrequest.json();
    console.log(apipostrequestbody);

})