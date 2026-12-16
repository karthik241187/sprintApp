// Generated from: features/NetworkSync.feature
import { test } from "playwright-bdd";

test.describe('Task Sync Network Interception', () => {

  test.describe('Verify UI feedback when task sync API returns <status>', () => {

    test('Verify UI feedback when task sync API returns 200', { tag: ['@Req_008'] }, async ({ Given, When, Then, And, page }) => { 
      await Given('I open the SprintFlow home page', null, { page }); 
      await And('the task sync API is mocked to return status 200 with message "ok"', null, { page }); 
      await When('I trigger the task sync'); 
      await Then('I should see the sync status message "Synced successfully"'); 
    });

    test('Verify UI feedback when task sync API returns 500', { tag: ['@Req_008'] }, async ({ Given, When, Then, And, page }) => { 
      await Given('I open the SprintFlow home page', null, { page }); 
      await And('the task sync API is mocked to return status 500 with message "error"', null, { page }); 
      await When('I trigger the task sync'); 
      await Then('I should see the sync status message "Server sync failed"'); 
    });

  });

});

// == technical section ==

test.beforeEach('BeforeEach Hooks', ({ $runScenarioHooks, page }) => $runScenarioHooks('before', { page }));

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features/NetworkSync.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":8,"pickleLine":12,"tags":["@Req_008"],"steps":[{"pwStepLine":9,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given I open the SprintFlow home page","stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"And the task sync API is mocked to return status 200 with message \"ok\"","stepMatchArguments":[{"group":{"start":45,"value":"200"},"parameterTypeName":"int"},{"group":{"start":62,"value":"\"ok\"","children":[{"start":63,"value":"ok","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":11,"gherkinStepLine":7,"keywordType":"Action","textWithKeyword":"When I trigger the task sync","stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":8,"keywordType":"Outcome","textWithKeyword":"Then I should see the sync status message \"Synced successfully\"","stepMatchArguments":[{"group":{"start":37,"value":"\"Synced successfully\"","children":[{"start":38,"value":"Synced successfully","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":15,"pickleLine":13,"tags":["@Req_008"],"steps":[{"pwStepLine":16,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given I open the SprintFlow home page","stepMatchArguments":[]},{"pwStepLine":17,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"And the task sync API is mocked to return status 500 with message \"error\"","stepMatchArguments":[{"group":{"start":45,"value":"500"},"parameterTypeName":"int"},{"group":{"start":62,"value":"\"error\"","children":[{"start":63,"value":"error","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":18,"gherkinStepLine":7,"keywordType":"Action","textWithKeyword":"When I trigger the task sync","stepMatchArguments":[]},{"pwStepLine":19,"gherkinStepLine":8,"keywordType":"Outcome","textWithKeyword":"Then I should see the sync status message \"Server sync failed\"","stepMatchArguments":[{"group":{"start":37,"value":"\"Server sync failed\"","children":[{"start":38,"value":"Server sync failed","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end