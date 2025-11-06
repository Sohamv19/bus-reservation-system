package com.busreservation.service;

import com.busreservation.dto.PassengerDto;
import com.busreservation.model.Booking;
import java.time.LocalDate;
import java.util.List;

public interface BookingService {
    List<Integer> getBookedSeats(Long scheduleId, LocalDate date);
    Booking bookSeat(Long scheduleId, int seatNumber, String username, LocalDate date);
    List<PassengerDto> getPassengersBySchedule(Long scheduleId);

    // --- ADDED THIS METHOD ---
    Booking saveBooking(Booking booking);
}