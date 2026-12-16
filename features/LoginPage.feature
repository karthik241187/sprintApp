Feature: Verify Login Page Functionality

  @Negative @Req_001 @unauth
  Scenario: Verify User not able to login with invalid credentials
    Given I open the login page
    When I sign in with invalid "invalid_user@example.com" and invalid "Admin1233453!"
    Then I should see error message

  @Positive @Req_002 @unauth
  Scenario: Verify User able to login with valid Credentials
    Given I open the login page
    When I sign in with "admin@sprintflow.io" and "Admin123!"
    Then I should see the Sprint Board
    And I should see the "admin" badge for "admin@sprintflow.io"
    And I reload the page
    And I should see the "admin" badge for "admin@sprintflow.io"
