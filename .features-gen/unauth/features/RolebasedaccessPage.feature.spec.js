// Generated from: features/RolebasedaccessPage.feature
import { test } from "playwright-bdd";

test.describe('Role Based Access', () => {

  test('Verify viewer role hides the "Add Task", "Delete" buttons, and disables task completion checkboxes.', { tag: ['@Positive', '@Req_004', '@unauth'] }, async ({ Given, When, Then, And, page }) => { 
    await Given('I open the login page', null, { page }); 
    await When('I sign in with "viewer@sprintflow.io" and "View123!"', null, { page }); 
    await And('I should see the Sprint Board', null, { page }); 
    await And('I should see the "viewer" badge for "viewer@sprintflow.io"', null, { page }); 
    await Then('I should see the task completion checkbox are disabled', null, { page }); 
    await And('I should see the Add Task button and Delete button is not visible', null, { page }); 
  });

});

// == technical section ==

test.beforeEach('BeforeEach Hooks', ({ $runScenarioHooks, page }) => $runScenarioHooks('before', { page }));

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features/RolebasedaccessPage.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":4,"tags":["@Positive","@Req_004","@unauth"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given I open the login page","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"When I sign in with \"viewer@sprintflow.io\" and \"View123!\"","stepMatchArguments":[{"group":{"start":15,"value":"\"viewer@sprintflow.io\"","children":[{"start":16,"value":"viewer@sprintflow.io","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":42,"value":"\"View123!\"","children":[{"start":43,"value":"View123!","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":9,"gherkinStepLine":7,"keywordType":"Action","textWithKeyword":"And I should see the Sprint Board","stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":8,"keywordType":"Action","textWithKeyword":"And I should see the \"viewer\" badge for \"viewer@sprintflow.io\"","stepMatchArguments":[{"group":{"start":17,"value":"\"viewer\"","children":[{"start":18,"value":"viewer","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":36,"value":"\"viewer@sprintflow.io\"","children":[{"start":37,"value":"viewer@sprintflow.io","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":11,"gherkinStepLine":9,"keywordType":"Outcome","textWithKeyword":"Then I should see the task completion checkbox are disabled","stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":10,"keywordType":"Outcome","textWithKeyword":"And I should see the Add Task button and Delete button is not visible","stepMatchArguments":[]}]},
]; // bdd-data-end