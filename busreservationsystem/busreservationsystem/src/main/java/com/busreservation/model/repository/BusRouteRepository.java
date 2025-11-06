package com.busreservation.model.repository;

import com.busreservation.model.BusRoute;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface BusRouteRepository extends JpaRepository<BusRoute, Long> {
    // Replaced findAll() with the new method
    List<BusRoute> findByFromCityIgnoreCaseAndToCityIgnoreCase(String fromCity, String toCity);
}