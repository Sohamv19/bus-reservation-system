package com.busreservation.model.repository;

import com.busreservation.model.BusSchedule;
import com.busreservation.model.BusRoute;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface BusScheduleRepository extends JpaRepository<BusSchedule, Long> {
    List<BusSchedule> findAll();
    List<BusSchedule> findByRouteInAndIsActiveTrue(List<BusRoute> routes); // <--- add this line
}
