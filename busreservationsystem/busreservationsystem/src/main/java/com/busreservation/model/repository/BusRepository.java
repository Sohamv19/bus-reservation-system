package com.busreservation.model.repository;

import com.busreservation.model.Bus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface BusRepository extends JpaRepository<Bus, Long> {

    // This is the only method this file should have (besides the inherited ones)
    Optional<Bus> findByBusNumber(String busNumber);
}