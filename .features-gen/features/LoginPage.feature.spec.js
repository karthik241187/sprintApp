// Generated from: features/LoginPage.feature
import { test } from "playwright-bdd";

test.describe('Verify Login Page Functionality', () => {

  test('Verify User not able to login with invalid credentials', { tag: ['@Negative', '@Req_001'] }, async ({ Given, When, Then, And, page }) => { 
    await Given('User on the login page', null, { page }); 
    await When('user enter invalid username and password', null, { page }); 
    await And('user click on login button', null, { page }); 
    await Then('user should see error message', null, { page }); 
  });

  test('Verify User able to login with valid Credentials', { tag: ['@Positive', '@Req_002'] }, async ({ Given, When, Then, And, page }) => { 
    await Given('User on the login page', null, { page }); 
    await When('user enter valid username and password', null, { page }); 
    await And('user click on login button', null, { page }); 
    await Then('user should see the dashboard page', null, { page }); 
    await And('I reload the page', null, { page }); 
    await And('user should see the dashboard page', null, { page }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features/LoginPage.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":4,"tags":["@Negative","@Req_001"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given User on the login page","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"When user enter invalid username and password","stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":7,"keywordType":"Action","textWithKeyword":"And user click on login button","stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":8,"keywordType":"Outcome","textWithKeyword":"Then user should see error message","stepMatchArguments":[]}]},
  {"pwTestLine":13,"pickleLine":11,"tags":["@Positive","@Req_002"],"steps":[{"pwStepLine":14,"gherkinStepLine":12,"keywordType":"Context","textWithKeyword":"Given User on the login page","stepMatchArguments":[]},{"pwStepLine":15,"gherkinStepLine":13,"keywordType":"Action","textWithKeyword":"When user enter valid username and password","stepMatchArguments":[]},{"pwStepLine":16,"gherkinStepLine":14,"keywordType":"Action","textWithKeyword":"And user click on login button","stepMatchArguments":[]},{"pwStepLine":17,"gherkinStepLine":15,"keywordType":"Outcome","textWithKeyword":"Then user should see the dashboard page","stepMatchArguments":[]},{"pwStepLine":18,"gherkinStepLine":16,"keywordType":"Outcome","textWithKeyword":"And I reload the page","stepMatchArguments":[]},{"pwStepLine":19,"gherkinStepLine":17,"keywordType":"Outcome","textWithKeyword":"And user should see the dashboard page","stepMatchArguments":[]}]},
]; // bdd-data-end