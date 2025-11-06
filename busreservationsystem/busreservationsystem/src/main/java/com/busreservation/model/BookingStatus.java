package com.busreservation.model;

public enum BookingStatus {
    PENDING,      // Initial state when booking is created
    CONFIRMED,    // After payment is confirmed
    PAID,         // Admin counter booking (cash payment)
    CANCELLED,    // Booking was cancelled
    COMPLETED     // Journey completed
}
