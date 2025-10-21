@EMIR
Feature: EMIR Test Cases

Background: Prerequisites
    Given User is able to Login
    When Table headers are as expected

  @Second
    Scenario: HomePage Table Data
    Then Numbers should match between columns
    And Response File is not ingested


  @Sixth
    Scenario: Header for Records
        When Workbaskets contain error records
        Then  Alert Page have all the expected headers
        
  @Seventh
    Scenario: Error record Checks
        When Workbaskets contain error records
        Then Error record UI is working correctly  