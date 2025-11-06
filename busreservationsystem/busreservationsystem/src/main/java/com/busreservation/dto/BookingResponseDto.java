package com.busreservation.dto;

import com.busreservation.model.Booking;
import lombok.Data;
import java.math.BigDecimal;
import java.util.List;

@Data
public class BookingResponseDto {
    private String message;
    private List<Booking> bookings;
    private BigDecimal totalAmount;

    public BookingResponseDto(String message, List<Booking> bookings, BigDecimal totalAmount) {
        this.message = message;
        this.bookings = bookings;
        this.totalAmount = totalAmount;
    }
}