@EMIR
Feature: EMIR Test Cases

Background: Prerequisites
    Given User is able to Login
    When Table headers are as expected

  
    Scenario: HomePage Table Data
      Then Numbers should match between columns
      And Response File is not ingested


  
    Scenario: Header for Records
      When Workbaskets contain error records
      Then  Alert Page have all the expected headers
        
  
    Scenario: Error record Checks
      When Workbaskets contain error records
      Then Error record UI is working correctly  