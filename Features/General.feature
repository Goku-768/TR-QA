@General
 Feature: General TR Test Cases


Background: Prerequisites
    Given User is able to Login


  Scenario: DropDown Options
    When HomePage is displayed
    Then Regime Dropdown Options must be as expected

  Scenario: Top Panel Options
    When HomePage is displayed
    Then Panel Options are as Clickable and work as expected 


  Scenario: HomePage Section Buttons
    When HomePage Section Buttons are as expected
    Then Each section is displayed when clicked
