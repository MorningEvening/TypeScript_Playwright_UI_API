
import {test,expect} from "../../fixtures/hooks-fixture"

test("Verify widget under dashbaord" , async({gotoURL,dashboardPage})=>{

    await expect(dashboardPage.dashboardWidget1).toBeVisible()
    await expect(dashboardPage.dashboardWidget2).toBeVisible()

})