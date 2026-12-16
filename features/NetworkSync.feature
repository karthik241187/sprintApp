Feature: Task Sync Network Interception

  @Req_008
  Scenario Outline: Verify UI feedback when task sync API returns <status>
    Given I open the SprintFlow home page
    And the task sync API is mocked to return status <status> with message "<apiMessage>"
    When I trigger the task sync
    Then I should see the sync status message "<uiMessage>"

    Examples:
      | status | apiMessage | uiMessage           |
      | 200    | ok         | Synced successfully |
      | 500    | error      | Server sync failed  |