
import {test,expect} from "../../fixtures/hooks-fixture"

test("Add Employee and very success", async({gotoURL,pimPage})=>{

    await pimPage.gotoPIMPage();
    await expect (pimPage.addEmployee).toBeVisible();
})
