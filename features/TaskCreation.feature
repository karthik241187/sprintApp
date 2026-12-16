Feature: Task Creation & Validation

@Positive @Req_005
Scenario: Submitting shoter and validating error message
Given I open the SprintFlow home page
And I enter "TS" as input in create task title field 
And I click on create task button
Then I should see the error message "Task title must be at least 3 characters"
And I enter "TS QA Task" as input in create task title field 
And I click on create task button
Then I see task is created sucessfully with title "TS QA Task"
