@MIFIR_FUNCTIONS
Feature: Mifir Functionalities

Background: Prerequisites
    Given User is able to Login
    When Table headers for Mifir are as expected
    Then An error record is selected in one of the two workbaskets
    

    Scenario: Confirm Escalation of the record
        Given The record is escalated
        When The record shows up in four eyes work basket 
        Then If confirmed, the error should be in escalated work basket


    Scenario: Deny Escalation of the record
        Given The record is escalated
        When The record shows up in four eyes work basket 
        Then If denied, the error should be in the error work baskets


    Scenario: Confirm Deselection of the record
        Given The record is deselected
        When  The record shows up in four eyes work basket 
        Then  If confirmed, the record should be in deselected work basket


    Scenario: Deny Deselection of the record
        Given The record is deselected
        When  The record shows up in four eyes work basket 
        Then  If confirmed, the record should be in error work baskets







