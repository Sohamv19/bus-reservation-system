package com.busreservation.controller;

import com.busreservation.dto.AdminBookingRequestDto;
import com.busreservation.dto.PassengerDto;
import com.busreservation.model.Booking;
import com.busreservation.model.BookingStatus;
import com.busreservation.service.BookingService;
import com.busreservation.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "http://localhost:3000")
public class AdminController {

    @Autowired private BookingService bookingService;
    @Autowired private UserService userService;

    @GetMapping("/passengers/{scheduleId}")
    @PreAuthorize("hasRole('ADMIN')")
    public List<PassengerDto> getPassengerList(@PathVariable Long scheduleId) {
        return bookingService.getPassengersBySchedule(scheduleId);
    }

    @PostMapping("/book-for-passenger")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> bookForPassenger(@RequestBody AdminBookingRequestDto bookingRequest) { // <-- USES NEW DTO
        try {
            String username = userService.findUserByEmail(bookingRequest.getPassengerEmail()).getUsername();

            Booking newBooking = bookingService.bookSeat(
                    bookingRequest.getScheduleId(),
                    bookingRequest.getSeatNumber(),
                    username,
                    bookingRequest.getTravelDate()
            );

            newBooking.setStatus(BookingStatus.PAID);
            newBooking.setPassengerName(bookingRequest.getPassengerName());
            bookingService.saveBooking(newBooking);

            return ResponseEntity.ok(newBooking);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}