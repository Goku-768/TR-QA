@HTO 
Feature: Homepage Table Options

Background: Prerequisites
    Given User is able to Login
    When Table headers for Mifir are as expected
    
@Fourth
    Scenario: Mifir Color Codes
        Then Color codes match the numbers populated in the table

@Fifth
    Scenario: Mifir Response File
        Then Dropdown Button is displayed
        And Dropdown view after click should be as expected

@Sixth
    Scenario: Header for Records
        When Workbaskets contain error records
        Then  Alert Page have all the expected headers
        
@Seventh
    Scenario: Error record Checks
        When Workbaskets contain error records
        Then Error record UI is working correctly




     


      
   

