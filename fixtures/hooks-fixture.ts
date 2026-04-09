
import {test as baseTest} from "./pom-fixture";

type hooksFixture ={
    gotoURL:any;
    logout:any;
}

export const test = baseTest.extend<hooksFixture>({

    gotoURL:async({loginPage}, use) =>{
        console.log("Inside the pom fixture the url is ", process.env.BASE_URL+"/web/index.php/dashboard/index");
        await loginPage.gotoOrangeHRM(process.env.BASE_URL+"/web/index.php/dashboard/index");
        await use();
    },
    logout:async({userPage},use)=>{
        await use();
        await userPage.logout();
    }
})

export {expect} from "@playwright/test";