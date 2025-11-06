package com.busreservation.model;

public enum PaymentStatus {
    CREATED,      // Payment order created
    PENDING,      // Awaiting payment
    SUCCESS,      // Payment successful
    FAILED,       // Payment failed
    CANCELLED,    // Payment cancelled
    REFUNDED      // Payment refunded
}
