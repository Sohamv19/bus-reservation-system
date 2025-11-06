package com.busreservation.controller;

import com.busreservation.model.*;
import com.busreservation.model.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.*;

@RestController
@RequestMapping("/api/booking")
@CrossOrigin(origins = "http://localhost:3000")
public class BookingController {

    @Autowired
    private BookingRepository bookingRepository;
    @Autowired
    private BusScheduleRepository scheduleRepository;
    @Autowired
    private PassengerRepository passengerRepository;

    @PostMapping
    public Booking createBooking(@RequestBody BookingRequest request) {
        System.out.println("📝 Creating booking for schedule: " + request.getScheduleId());

        BusSchedule schedule = scheduleRepository.findById(request.getScheduleId())
                .orElseThrow(() -> new RuntimeException("Schedule not found"));

        Booking booking = new Booking();
        booking.setSchedule(schedule);
        booking.setStatus(BookingStatus.CONFIRMED); // ✅ Use enum instead of String
        booking.setBookingDate(new Date());
        booking.setTravelDate(LocalDate.now());
        booking.setTotalPrice(request.getTotalPrice());

        Booking savedBooking = bookingRepository.save(booking);

        // Save passengers
        for (PassengerRequest passengerReq : request.getPassengers()) {
            Passenger passenger = new Passenger();
            passenger.setName(passengerReq.getName());
            passenger.setAge(passengerReq.getAge());
            passenger.setContact(passengerReq.getContact());
            passenger.setBooking(savedBooking);
            passengerRepository.save(passenger);
        }

        System.out.println("✅ Booking created successfully: " + savedBooking.getId());
        return savedBooking;
    }

    @GetMapping("/{id}")
    public Booking getBooking(@PathVariable Long id) {
        return bookingRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Booking not found"));
    }

    // Request DTOs
    public static class BookingRequest {
        private Long scheduleId;
        private List<PassengerRequest> passengers;
        private BigDecimal totalPrice;

        public Long getScheduleId() { return scheduleId; }
        public void setScheduleId(Long scheduleId) { this.scheduleId = scheduleId; }
        public List<PassengerRequest> getPassengers() { return passengers; }
        public void setPassengers(List<PassengerRequest> passengers) { this.passengers = passengers; }
        public BigDecimal getTotalPrice() { return totalPrice; }
        public void setTotalPrice(BigDecimal totalPrice) { this.totalPrice = totalPrice; }
    }

    public static class PassengerRequest {
        private String name;
        private Integer age;
        private String contact;

        public String getName() { return name; }
        public void setName(String name) { this.name = name; }
        public Integer getAge() { return age; }
        public void setAge(Integer age) { this.age = age; }
        public String getContact() { return contact; }
        public void setContact(String contact) { this.contact = contact; }
    }
}
