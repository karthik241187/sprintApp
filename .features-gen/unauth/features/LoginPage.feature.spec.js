// Generated from: features/LoginPage.feature
import { test } from "playwright-bdd";

test.describe('Verify Login Page Functionality', () => {

  test('Verify User not able to login with invalid credentials', { tag: ['@Negative', '@Req_001', '@unauth'] }, async ({ Given, When, Then, page }) => { 
    await Given('I open the login page', null, { page }); 
    await When('I sign in with invalid "invalid_user@example.com" and invalid "Admin1233453!"', null, { page }); 
    await Then('I should see error message', null, { page }); 
  });

  test('Verify User able to login with valid Credentials', { tag: ['@Positive', '@Req_002', '@unauth'] }, async ({ Given, When, Then, And, page }) => { 
    await Given('I open the login page', null, { page }); 
    await When('I sign in with "admin@sprintflow.io" and "Admin123!"', null, { page }); 
    await Then('I should see the Sprint Board', null, { page }); 
    await And('I should see the "admin" badge for "admin@sprintflow.io"', null, { page }); 
    await And('I reload the page', null, { page }); 
    await And('I should see the "admin" badge for "admin@sprintflow.io"', null, { page }); 
  });

});

// == technical section ==

test.beforeEach('BeforeEach Hooks', ({ $runScenarioHooks, page }) => $runScenarioHooks('before', { page }));

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features/LoginPage.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":4,"tags":["@Negative","@Req_001","@unauth"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given I open the login page","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"When I sign in with invalid \"invalid_user@example.com\" and invalid \"Admin1233453!\"","stepMatchArguments":[{"group":{"start":23,"value":"\"invalid_user@example.com\"","children":[{"start":24,"value":"invalid_user@example.com","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":62,"value":"\"Admin1233453!\"","children":[{"start":63,"value":"Admin1233453!","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":9,"gherkinStepLine":7,"keywordType":"Outcome","textWithKeyword":"Then I should see error message","stepMatchArguments":[]}]},
  {"pwTestLine":12,"pickleLine":10,"tags":["@Positive","@Req_002","@unauth"],"steps":[{"pwStepLine":13,"gherkinStepLine":11,"keywordType":"Context","textWithKeyword":"Given I open the login page","stepMatchArguments":[]},{"pwStepLine":14,"gherkinStepLine":12,"keywordType":"Action","textWithKeyword":"When I sign in with \"admin@sprintflow.io\" and \"Admin123!\"","stepMatchArguments":[{"group":{"start":15,"value":"\"admin@sprintflow.io\"","children":[{"start":16,"value":"admin@sprintflow.io","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":41,"value":"\"Admin123!\"","children":[{"start":42,"value":"Admin123!","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":15,"gherkinStepLine":13,"keywordType":"Outcome","textWithKeyword":"Then I should see the Sprint Board","stepMatchArguments":[]},{"pwStepLine":16,"gherkinStepLine":14,"keywordType":"Outcome","textWithKeyword":"And I should see the \"admin\" badge for \"admin@sprintflow.io\"","stepMatchArguments":[{"group":{"start":17,"value":"\"admin\"","children":[{"start":18,"value":"admin","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":35,"value":"\"admin@sprintflow.io\"","children":[{"start":36,"value":"admin@sprintflow.io","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":17,"gherkinStepLine":15,"keywordType":"Outcome","textWithKeyword":"And I reload the page","stepMatchArguments":[]},{"pwStepLine":18,"gherkinStepLine":16,"keywordType":"Outcome","textWithKeyword":"And I should see the \"admin\" badge for \"admin@sprintflow.io\"","stepMatchArguments":[{"group":{"start":17,"value":"\"admin\"","children":[{"start":18,"value":"admin","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":35,"value":"\"admin@sprintflow.io\"","children":[{"start":36,"value":"admin@sprintflow.io","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end