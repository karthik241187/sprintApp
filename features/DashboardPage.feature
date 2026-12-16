Feature: Sprint Board Dashboard

  @Positive @Req_003
  Scenario: Admin lands directly on Sprint Board using saved session
    Given I open the SprintFlow home page
    Then I should see the Sprint Board
    And I should see the "admin" badge for "admin@sprintflow.io"

  @Positive @Req_005
  Scenario: 