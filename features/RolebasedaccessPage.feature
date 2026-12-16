Feature: Role Based Access

  @Positive @Req_004 @unauth
  Scenario: Verify viewer role hides the "Add Task", "Delete" buttons, and disables task completion checkboxes.
    Given I open the login page
    When I sign in with "viewer@sprintflow.io" and "View123!"
    And I should see the Sprint Board
    And I should see the "viewer" badge for "viewer@sprintflow.io"
    Then I should see the task completion checkbox are disabled
    And I should see the Add Task button and Delete button is not visible
