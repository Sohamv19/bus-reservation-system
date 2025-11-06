package com.busreservation.dto;

import lombok.Data;
import java.time.LocalDate;
import java.util.List; // Make sure this is imported

@Data
public class BookingRequestDto {
    private Long scheduleId;
    private List<Integer> seatNumbers; // ✅ CRITICAL: Must be List<Integer>
    private LocalDate travelDate;
    private String passengerName;
}