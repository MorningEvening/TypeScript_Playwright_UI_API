
import { Page, Locator} from "@playwright/test";

export class PIMPage{

    readonly page:Page;
    readonly pimSelect:Locator;
    readonly addEmployee:Locator;

    constructor(page:Page){
        this.page = page;
        this.pimSelect = page.getByText("PIM");
        this.addEmployee = page.getByText("Add Employee");
    }

    async gotoPIMPage(){
       this.pimSelect.click(); 
    }

}