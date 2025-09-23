/*const{test, expect}=require('@playwright/test')
const { request } = require('http')


var userid;

test("Get users", async({request})=>{

const response = await request.get('https://reqres.in/api/users?page=2')
console.log(await response.json())
expect(response.status()).toBe(200)
})*/

/*test("Create users", async({request})=>{
const response = await request.post("https://reqres.in/api/users",  
    {data:{"name":"kumar","job":"Test engineer"},
     headers:{"Accept":"application/json"}
})
  console.log(await response.json())
    expect(response.status()).toBe(401)

    var res =await response.json();
    userid=res.id

})*/


/*test("Update users", async({request})=>{

const response = await request.post("https://reqres.in/api/users"+userid,  
    {data:{"name":"kumar","job":"Test engineer"},
     headers:{"Accept":"application/json"}
})
  console.log(await response.json())
    expect(response.status()).toBe(401)
    
})*/


/*test("Delete users", async({request})=>{

   const response = await request.delete("https://reqres.in/api/users/411"+userid)

expect(response.status()).toBe(204)
    
})*/