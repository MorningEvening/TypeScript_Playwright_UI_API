
import {Page, Locator} from "@playwright/test";
 
export class DashboardPage{

    readonly page:Page;
    readonly dashboardTitleText:Locator;
    readonly dashboardWidget1:Locator;
    readonly dashboardWidget2:Locator;


    constructor(page : Page){
        this.page = page;
        this.dashboardTitleText = page.getByRole('heading', {name: 'Dashboard'});
        this.dashboardWidget1 = page.getByText('Time at Work');
        this.dashboardWidget2 = page.getByText('Quick Launch');
    }
}
