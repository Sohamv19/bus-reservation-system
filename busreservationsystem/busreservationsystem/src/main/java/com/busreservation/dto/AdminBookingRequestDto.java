package com.busreservation.dto;

import lombok.Data;
import java.time.LocalDate;

@Data
public class AdminBookingRequestDto {
    private Long scheduleId;
    private Integer seatNumber; // <-- For single-seat admin booking
    private LocalDate travelDate;
    private String passengerName;
    private String passengerEmail;
}