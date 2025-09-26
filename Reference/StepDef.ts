import { Given, Then, When } from "@cucumber/cucumber";
import { startApplicationPage, page, leftMainPage } from "../../globalPagesSetup";
import { productInfo } from "../../utilities/qa-data-reader";
import { expect} from "@playwright/test";
import {softExpect,assertAll, CustomErrorWrapper} from "../../utilities/softAssert";

Then('The system displays the text Cydeo Secure Checkout', async function () {
const errors: CustomErrorWrapper[] = [];
await softExpect(async ()=> await expect(leftMainPage.secureCheckout).toBeVisible(),errors, "Cydeo Secure Checkout is displayed",this.page)
await assertAll(errors, this.attach);
});
Then('The system should display the program name.', async function () {
const errors: CustomErrorWrapper[] = [];
await softExpect(async ()=> expect(leftMainPage.programName).toBeVisible(),errors,"Program name is displayed",this.page)
await assertAll(errors, this.attach);
});