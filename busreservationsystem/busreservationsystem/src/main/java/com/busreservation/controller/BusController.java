package com.busreservation.controller;

import com.busreservation.model.BusRoute;
import com.busreservation.model.BusSchedule;
import com.busreservation.model.repository.BusRouteRepository;
import com.busreservation.model.repository.BusScheduleRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/bus")
@CrossOrigin(origins = "http://localhost:3000")
public class BusController {

    @Autowired
    private BusRouteRepository routeRepository;

    @Autowired
    private BusScheduleRepository scheduleRepository;

    // Get all routes - PUBLIC ENDPOINT
    @GetMapping("/routes")
    public ResponseEntity<?> getAllRoutes() {
        try {
            List<BusRoute> routes = routeRepository.findAll();
            System.out.println("✅ [BusController] Fetching all routes: " + routes.size() + " found");

            if (routes.isEmpty()) {
                System.out.println("⚠️ WARNING: No routes in database!");
            }

            return ResponseEntity.ok(routes);
        } catch (Exception e) {
            System.err.println("❌ Error fetching routes: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error fetching routes: " + e.getMessage());
        }
    }

    // Search schedules by from and to city - PUBLIC ENDPOINT
    @GetMapping("/schedules")
    public ResponseEntity<?> searchSchedules(
            @RequestParam String from,
            @RequestParam String to) {

        try {
            System.out.println("🔍 [BusController] Searching schedules: " + from + " → " + to);

            List<BusSchedule> allSchedules = scheduleRepository.findAll();
            System.out.println("📊 Total schedules in DB: " + allSchedules.size());

            List<BusSchedule> filteredSchedules = allSchedules.stream()
                    .filter(schedule -> {
                        boolean match = schedule.getRoute() != null &&
                                schedule.getRoute().getFromCity() != null &&
                                schedule.getRoute().getFromCity().equalsIgnoreCase(from) &&
                                schedule.getRoute().getToCity() != null &&
                                schedule.getRoute().getToCity().equalsIgnoreCase(to) &&
                                schedule.getIsActive() != null &&
                                schedule.getIsActive();

                        if (match) {
                            System.out.println("✅ Found: " + schedule.getBus().getBusName() +
                                    " @ " + schedule.getDepartureTime());
                        }
                        return match;
                    })
                    .collect(Collectors.toList());

            System.out.println("✅ Filtered result: " + filteredSchedules.size() + " schedules found");

            if (filteredSchedules.isEmpty()) {
                System.out.println("⚠️ No schedules found for: " + from + " → " + to);
            }

            return ResponseEntity.ok(filteredSchedules);

        } catch (Exception e) {
            System.err.println("❌ Error searching schedules: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error: " + e.getMessage());
        }
    }

    // Get single schedule by ID - for seat map
    @GetMapping("/schedules/{id}")
    public ResponseEntity<?> getScheduleById(@PathVariable Long id) {
        try {
            return scheduleRepository.findById(id)
                    .map(schedule -> {
                        System.out.println("✅ Schedule found: " + schedule.getBus().getBusName());
                        return ResponseEntity.ok(schedule);
                    })
                    .orElseGet(() -> {
                        System.err.println("❌ Schedule not found: " + id);
                        return ResponseEntity.notFound().build();
                    });
        } catch (Exception e) {
            System.err.println("❌ Error: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Error: " + e.getMessage());
        }
    }
}
