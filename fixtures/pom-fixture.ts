import {test as baseTest} from "@playwright/test"
import { LoginPage } from "../pages/LoginPage"
import { DashboardPage } from "../pages/DashboardPage"
import { UserPage } from "../pages/UserPage"
import {PIMPage} from "../pages/PIMPage"


type PomFixturesType = {
    loginPage : LoginPage;
    dashboardPage : DashboardPage;
    userPage:UserPage;
    pimPage:PIMPage;
}

export const test = baseTest.extend<PomFixturesType>({

    loginPage:async ({page},use) => {
        const loginPageObj = new LoginPage(page);
        await use(loginPageObj);
    },
    dashboardPage:async ({page},use) => {
        const dashboardPageObj = new DashboardPage(page);
        await use(dashboardPageObj);
    },
    userPage:async ({page},use) => {
        const UserPageObj = new UserPage(page);
        await use(UserPageObj);
    },
    pimPage:async({page},use) =>{
        const pimPageObj = new PIMPage(page);
        await use(pimPageObj);
    }

})