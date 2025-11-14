@MIFIR_RESUBMISSION
Feature: Mifir Resubmisson


Background: Prerequisites
    Given User is able to Login
    When Table headers for Mifir are as expected
    Then Error record with timeStamp error is selected


    Scenario: Confirm Resubmission of the record    
        Given The record is resubmitted
        When  The record shows up in four eyes work basket 
        Then  If confirmed, the record should not be found in any of the workbaskets
        And   A PAR file must be generated


    Scenario: Deny Resubmission of the record 
        Given The record is resubmitted
        When  The record shows up in four eyes work basket 
        Then  If denied, the error should be in the error work baskets
