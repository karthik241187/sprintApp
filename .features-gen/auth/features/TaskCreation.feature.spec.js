// Generated from: features/TaskCreation.feature
import { test } from "playwright-bdd";

test.describe('Task Creation & Validation', () => {

  test('Submitting shoter and validating error message', { tag: ['@Positive', '@Req_005'] }, async ({ Given, Then, And, page }) => { 
    await Given('I open the SprintFlow home page', null, { page }); 
    await And('I enter "TS" as input in create task title field', null, { page }); 
    await And('I click on create task button', null, { page }); 
    await Then('I should see the error message "Task title must be at least 3 characters"', null, { page }); 
    await And('I enter "TS QA Task" as input in create task title field', null, { page }); 
    await And('I click on create task button', null, { page }); 
    await Then('I see task is created sucessfully with title "TS QA Task"', null, { page }); 
  });

});

// == technical section ==

test.beforeEach('BeforeEach Hooks', ({ $runScenarioHooks, page }) => $runScenarioHooks('before', { page }));

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features/TaskCreation.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":4,"tags":["@Positive","@Req_005"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given I open the SprintFlow home page","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"And I enter \"TS\" as input in create task title field","stepMatchArguments":[{"group":{"start":8,"value":"\"TS\"","children":[{"start":9,"value":"TS","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":9,"gherkinStepLine":7,"keywordType":"Context","textWithKeyword":"And I click on create task button","stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":8,"keywordType":"Outcome","textWithKeyword":"Then I should see the error message \"Task title must be at least 3 characters\"","stepMatchArguments":[{"group":{"start":31,"value":"\"Task title must be at least 3 characters\"","children":[{"start":32,"value":"Task title must be at least 3 characters","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":11,"gherkinStepLine":9,"keywordType":"Outcome","textWithKeyword":"And I enter \"TS QA Task\" as input in create task title field","stepMatchArguments":[{"group":{"start":8,"value":"\"TS QA Task\"","children":[{"start":9,"value":"TS QA Task","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":12,"gherkinStepLine":10,"keywordType":"Outcome","textWithKeyword":"And I click on create task button","stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":11,"keywordType":"Outcome","textWithKeyword":"Then I see task is created sucessfully with title \"TS QA Task\"","stepMatchArguments":[{"group":{"start":45,"value":"\"TS QA Task\"","children":[{"start":46,"value":"TS QA Task","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end