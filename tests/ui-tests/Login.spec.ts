
import { expect } from "playwright/test";
import {test} from "../../fixtures/hooks-fixture"

// test.beforeEach('Before each test', async({loginPage})=>{
//     console.log("Inside before each")
//     await loginPage.gotoOrangeHRM(process.env.BASE_URL+"/web/index.php/dashboard/index")
// })

// test("Verify Admin tab is available",async ({gotoURL,loginPage}) => {

//      /* Encrypt and decrypt is rarely used in live projects so commenting below code */
//     // const commonUtilsObj = new CommonUtils();
//     // const encrypted_data = commonUtilsObj.encryptData(process.env.USER_NAME);
//     // commonUtilsObj.decryptData(encrypted_data)

   
//     /* The below code is moved to the save and reuse auth state */
//     // await loginPage.gotoOrangeHRM(process.env.BASE_URL)
//     // await loginPage.loginOrangeHRM(process.env.USER_NAME,process.env.PASSWORD);
    
//     console.log("Inside the Verify Admin test");
//     const adminText = await loginPage.adminLink.innerText();
//     expect(adminText).not.toBeNull()
// })

// test("Verify Claim tab is available",async ({loginPage}) => {
//     const claimText = await loginPage.claimLink.innerText();
//     expect(claimText).not.toBeNull()
// })

// test.afterEach("After each test", async({userPage})=>{
//     console.log("Inside after each")
//     userPage.logout();
// })
