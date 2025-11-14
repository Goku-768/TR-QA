@MIFIR
Feature: Homepage Table Options

Background: Prerequisites
    Given User is able to Login
    When Table headers for Mifir are as expected
    

    Scenario: Mifir Color Codes
        Then Color codes match the numbers populated in the table


    Scenario: Mifir Response File
        Then Dropdown Button is displayed
        And Dropdown view after click should be as expected


    Scenario: Header for Records
        When Workbaskets contain error records
        Then  Alert Page have all the expected headers
        

    Scenario: Error record Checks
        When Workbaskets contain error records
        Then Error record UI is working correctly




     


      
   

