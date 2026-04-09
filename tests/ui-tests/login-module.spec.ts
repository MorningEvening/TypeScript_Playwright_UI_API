
import {test,expect} from "../../fixtures/hooks-fixture"
import loginModuleData from "../../data/login-module-data.json"

test.use({storageState:{
    cookies:[],
    origins:[]
}})

test("[Login] - Positive TC - Verify that user log in with valid username and password", {
    tag :["@DEV"]
},
async({gotoURL,loginPage})=>{



})


test.describe("Invalid login tests",{tag:['@Negative']},()=>{

    test("[Login] - Negative TC - Verify that user cannot log in with Invalid password",{
        tag:["@ui","@smoke","@Login"]
    
    }, async({gotoURL,loginPage})=>{
    
        const username = process.env.USER_NAME;
        const password = loginModuleData.wrong_password;
        await loginPage.loginOrangeHRM(username,password);
        await expect(loginPage.invalidCredText).toHaveText(loginModuleData.invalid_cred_text);
        await expect(loginPage.userNameInput).toBeVisible();
        
    })
    test("Verify an error message  is displayed when login is eneterd without id and password", {tag :["@Login"]},
    async({gotoURL,loginPage})=>{
        await loginPage.loginOrangeHRM("","");
        await expect(loginPage.inputBlankUser).toHaveText(loginModuleData.Username_pass_blank);
        await expect(loginPage.inputBlankPass).toHaveText(loginModuleData.Username_pass_blank);
        //await expect(loginPage.userNameInput).toBeVisible();    
})
})




test("Verify with valid username but invalid password correct error message is displayed",async ({gotoURL,loginPage}) => {
    
})

