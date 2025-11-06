package com.busreservation.service;

import com.busreservation.dto.PassengerDto;
import com.busreservation.model.*;
import com.busreservation.model.repository.BookingRepository;
import com.busreservation.model.repository.BusScheduleRepository;
import com.busreservation.model.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class BookingServiceImpl implements BookingService {

    @Autowired private BookingRepository bookingRepo;
    @Autowired private BusScheduleRepository scheduleRepo;
    @Autowired private UserRepository userRepo;

    private static final BigDecimal GST_RATE = new BigDecimal("0.18");

    @Override
    public List<Integer> getBookedSeats(Long scheduleId, LocalDate date) {
        List<Booking> bookings = bookingRepo.findConfirmedBookingsByScheduleAndDate(scheduleId, date);
        return bookings.stream().map(Booking::getSeatNumber).collect(Collectors.toList());
    }

    @Override
    @Transactional
    public Booking bookSeat(Long scheduleId, int seatNumber, String username, LocalDate date) {

        List<Integer> alreadyBooked = getBookedSeats(scheduleId, date);
        if (alreadyBooked.contains(seatNumber)) {
            throw new RuntimeException("Seat " + seatNumber + " is already booked.");
        }

        User user = userRepo.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        BusSchedule schedule = scheduleRepo.findById(scheduleId)
                .orElseThrow(() -> new RuntimeException("Schedule not found"));

        BigDecimal basePrice = schedule.getBus().getPricePerSeat();
        BigDecimal finalPrice;

        if (user.getRole().equals("ROLE_USER")) {
            BigDecimal gstAmount = basePrice.multiply(GST_RATE);
            finalPrice = basePrice.add(gstAmount);
        } else {
            finalPrice = basePrice;
        }

        Booking booking = new Booking();
        booking.setUser(user);
        booking.setSchedule(schedule);
        booking.setTravelDate(date);
        booking.setSeatNumber(seatNumber);
        booking.setAmount(finalPrice);
        booking.setStatus(BookingStatus.PENDING);
        booking.setPassengerName(user.getFullName());

        return bookingRepo.save(booking);
    }

    @Override
    public List<PassengerDto> getPassengersBySchedule(Long scheduleId) {
        List<Booking> bookings = bookingRepo.findByScheduleId(scheduleId);

        // This line now creates the DTO with all the new fields
        return bookings.stream()
                .map(PassengerDto::new)
                .collect(Collectors.toList());
    }

    @Override
    public Booking saveBooking(Booking booking) {
        return bookingRepo.save(booking);
    }
}