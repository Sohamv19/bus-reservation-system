package com.busreservation.model.repository;

import com.busreservation.model.Booking;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface BookingRepository extends JpaRepository<Booking, Long> {

    // Find bookings by schedule ID
    List<Booking> findByScheduleId(Long scheduleId);

    // Find confirmed bookings by schedule and date
    @Query("SELECT b FROM Booking b WHERE b.schedule.id = :scheduleId AND b.travelDate = :date AND b.status = 'CONFIRMED'")
    List<Booking> findConfirmedBookingsByScheduleAndDate(@Param("scheduleId") Long scheduleId, @Param("date") LocalDate date);
}
