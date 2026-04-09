
import { expect } from "playwright/test";
import {test} from "../../fixtures/pom-fixture"

test("Login in the global setup", async({page, loginPage, dashboardPage}) => {

    await loginPage.gotoOrangeHRM(process.env.BASE_URL);
    await loginPage.loginOrangeHRM(process.env.USER_NAME,process.env.PASSWORD);
    await page.waitForURL(process.env.BASE_URL+"/web/index.php/dashboard/index"); 
    await expect (dashboardPage.dashboardTitleText).toHaveText('Dashboard')

    await page.context().storageState({
        path: './playwright/.auth/auth.json'
    })

})