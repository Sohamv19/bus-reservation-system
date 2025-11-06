package com.busreservation.dto;

import com.busreservation.model.Booking;
import lombok.Data;
import java.time.LocalDate;
import java.time.LocalTime; // Import this

@Data
public class PassengerDto {
    private Long bookingId;
    private String passengerName;
    private String username;
    private String userEmail;
    private String userPhone; // <-- ADDED
    private Integer seatNumber;
    private LocalDate travelDate;
    private String status;
    private String busName; // <-- ADDED
    private LocalTime departureTime; // <-- ADDED
    private LocalTime arrivalTime; // <-- ADDED

    // Constructor to convert from Booking entity
    public PassengerDto(Booking booking) {
        this.bookingId = booking.getId();
        this.passengerName = booking.getPassengerName();
        this.username = booking.getUser().getUsername();
        this.userEmail = booking.getUser().getEmail();
        this.userPhone = booking.getUser().getPhoneNumber(); // <-- ADDED
        this.seatNumber = booking.getSeatNumber();
        this.travelDate = booking.getTravelDate();
        this.status = booking.getStatus().toString();
        this.busName = booking.getSchedule().getBus().getBusName(); // <-- ADDED
        this.departureTime = booking.getSchedule().getDepartureTime(); // <-- ADDED
        this.arrivalTime = booking.getSchedule().getArrivalTime(); // <-- ADDED
    }
}