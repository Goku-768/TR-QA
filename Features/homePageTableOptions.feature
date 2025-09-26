@HTO 
Feature: Homepage Table Options
  
    Scenario: DropDown Options
    Given User is able to Login
    When HomePage is displayed
    Then Regime Dropdown Options must be as expected
@First
    Scenario: Top Panel Options
    Given User is able to Login
    When HomePage is displayed
    Then Panel Options are as Clickable and work as expected 

@Second
    Scenario: HomePage Table Data
    Given User is able to Login
    When Table headers are as expected
    Then Numbers should match between columns
    And Response File is not ingested
    
@Third
    Scenario: HomePage Section Buttons
    Given User is able to Login
    When HomePage Section Buttons are as expected
    Then Each section is displayed when clicked

@Fourth
    Scenario: Mifir Color Codes
    Given User is able to Login
    When Table headers for Mifir are as expected
    Then Color codes match the numbers populated in the table

@Fifth
    Scenario: Mifir Response File
    Given User is able to Login
    When Table headers for Mifir are as expected
    Then Dropdown Button is displayed
    And Dropdown view after click should be as expected

@Sixth
    Scenario: Header for Records
    Given User is able to Login
    When Table headers for Mifir are as expected
    Then Workbaskets contain error records and Alert Page have all the expected headers
     


      
   

