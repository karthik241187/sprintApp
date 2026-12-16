// Generated from: features/DashboardPage.feature
import { test } from "playwright-bdd";

test.describe('Sprint Board Dashboard', () => {

  test('Admin lands directly on Sprint Board using saved session', { tag: ['@Positive', '@Req_003'] }, async ({ Given, Then, And, page }) => { 
    await Given('I open the SprintFlow home page', null, { page }); 
    await Then('I should see the Sprint Board', null, { page }); 
    await And('I should see the "admin" badge for "admin@sprintflow.io"', null, { page }); 
  });

  test('', { tag: ['@Positive', '@Req_005'] }, async ({  }) => { 
  });

});

// == technical section ==

test.beforeEach('BeforeEach Hooks', ({ $runScenarioHooks, page }) => $runScenarioHooks('before', { page }));

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features/DashboardPage.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":4,"tags":["@Positive","@Req_003"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given I open the SprintFlow home page","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Outcome","textWithKeyword":"Then I should see the Sprint Board","stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":7,"keywordType":"Outcome","textWithKeyword":"And I should see the \"admin\" badge for \"admin@sprintflow.io\"","stepMatchArguments":[{"group":{"start":17,"value":"\"admin\"","children":[{"start":18,"value":"admin","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":35,"value":"\"admin@sprintflow.io\"","children":[{"start":36,"value":"admin@sprintflow.io","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":12,"pickleLine":10,"tags":["@Positive","@Req_005"],"steps":[]},
]; // bdd-data-end