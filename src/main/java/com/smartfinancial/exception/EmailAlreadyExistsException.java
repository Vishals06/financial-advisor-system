package com.smartfinancial.exception;

public class EmailAlreadyExistsException extends RuntimeException {


    public EmailAlreadyExistsException(String message) {
        super(message);
    }
}