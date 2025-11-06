package com.busreservation.config;

import com.busreservation.model.*;
import com.busreservation.model.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalTime;
import java.util.*;

@Component
public class DataSeeder implements CommandLineRunner {

    @Autowired private UserRepository userRepository;
    @Autowired private BusRepository busRepository;
    @Autowired private BusRouteRepository routeRepository;
    @Autowired private BusScheduleRepository scheduleRepository;
    @Autowired private PasswordEncoder passwordEncoder;

    @Override
    @Transactional
    public void run(String... args) throws Exception {
        System.out.println("\n🚌 Starting Database Seeding...\n");
        long start = System.currentTimeMillis();

        seedData();

        long duration = System.currentTimeMillis() - start;
        System.out.println("\n✅ SEEDING COMPLETE in " + duration + "ms");
        System.out.println("   📊 Users: " + userRepository.count());
        System.out.println("   🚌 Buses: " + busRepository.count());
        System.out.println("   🛣️  Routes: " + routeRepository.count());
        System.out.println("   🎫 Schedules: " + scheduleRepository.count());
        System.out.println("\n✨ Ready to book buses! ✨\n");
    }

    private void seedData() {
        // Users
        createUser("user", "user@test.com", "Test User", "ROLE_USER", "9876543210");
        createUser("admin", "admin@test.com", "Admin User", "ROLE_ADMIN", "9876543211");

        // 20 BUSES
        Bus[] buses = {
                createBus("MH-01-1111", "Shivneri Volvo", 45, "AC Seater", 15),
                createBus("MH-02-2222", "Neeta Travels", 40, "AC Seater", 14),
                createBus("MH-03-3333", "Scania Sleeper", 32, "AC Sleeper", 35),
                createBus("MH-04-4444", "MSRTC Express", 50, "AC Seater", 12),
                createBus("MH-05-5555", "Orange Sleeper", 30, "AC Sleeper", 38),
                createBus("MH-06-6666", "VRL Travels", 45, "AC Seater", 16),
                createBus("MH-07-7777", "Parveen Luxury", 28, "AC Sleeper", 40),
                createBus("MH-08-8888", "Purple Express", 48, "AC Seater", 13),
                createBus("MH-09-9999", "MSRTC Ordinary", 52, "Non-AC Seater", 8),
                createBus("MH-10-1010", "Ashwamedh", 35, "AC Sleeper", 36),
                createBus("MH-11-1111", "Red Bus", 45, "AC Seater", 15),
                createBus("MH-12-1212", "Blue Travel", 40, "AC Seater", 14),
                createBus("MH-13-1313", "Green Sleeper", 30, "AC Sleeper", 37),
                createBus("MH-14-1414", "Yellow Travels", 48, "AC Seater", 12),
                createBus("MH-15-1515", "White Sleeper", 32, "AC Sleeper", 36),
                createBus("MH-16-1616", "Gold Transport", 45, "AC Seater", 16),
                createBus("MH-17-1717", "Silver Luxury", 28, "AC Sleeper", 39),
                createBus("MH-18-1818", "Platinum Express", 50, "AC Seater", 13),
                createBus("MH-19-1919", "Diamond Coach", 52, "Non-AC Seater", 9),
                createBus("MH-20-2020", "Ruby Travels", 36, "AC Sleeper", 35)
        };
        System.out.println("✓ 20 buses created");

        // 30 ROUTES
        BusRoute[] routes = {
                createRoute("Mumbai", "Pune", "150 km", "3 hours"),
                createRoute("Pune", "Mumbai", "150 km", "3 hours"),
                createRoute("Mumbai", "Nashik", "165 km", "4 hours"),
                createRoute("Nashik", "Mumbai", "165 km", "4 hours"),
                createRoute("Pune", "Nashik", "210 km", "4 hours"),
                createRoute("Nashik", "Pune", "210 km", "4 hours"),
                createRoute("Mumbai", "Nagpur", "810 km", "14 hours"),
                createRoute("Nagpur", "Mumbai", "810 km", "14 hours"),
                createRoute("Pune", "Aurangabad", "230 km", "5 hours"),
                createRoute("Aurangabad", "Pune", "230 km", "5 hours"),
                createRoute("Mumbai", "Kolhapur", "410 km", "8 hours"),
                createRoute("Kolhapur", "Mumbai", "410 km", "8 hours"),
                createRoute("Pune", "Satara", "120 km", "3 hours"),
                createRoute("Satara", "Pune", "120 km", "3 hours"),
                createRoute("Pune", "Sangli", "150 km", "4 hours"),
                createRoute("Mumbai", "Ratnagiri", "340 km", "8 hours"),
                createRoute("Mumbai", "Alibag", "100 km", "2 hours"),
                createRoute("Aurangabad", "Nanded", "270 km", "5 hours"),
                createRoute("Aurangabad", "Latur", "150 km", "3 hours"),
                createRoute("Aurangabad", "Parbhani", "120 km", "3 hours"),
                createRoute("Nagpur", "Amravati", "155 km", "3 hours"),
                createRoute("Nagpur", "Wardha", "75 km", "2 hours"),
                createRoute("Nagpur", "Chandrapur", "160 km", "4 hours"),
                createRoute("Nashik", "Dhule", "160 km", "3 hours"),
                createRoute("Nashik", "Jalgaon", "130 km", "3 hours"),
                createRoute("Dhule", "Jalgaon", "60 km", "2 hours"),
                createRoute("Mumbai", "Thane", "30 km", "1 hours"),
                createRoute("Pune", "Ahmednagar", "120 km", "3 hours"),
                createRoute("Mumbai", "Solapur", "450 km", "8 hours"),
                createRoute("Kolhapur", "Satara", "120 km", "3 hours")
        };
        System.out.println("✓ 30 routes created");

        // Batch create 100+ SCHEDULES efficiently
        List<BusSchedule> schedules = new ArrayList<>();
        int busIdx = 0;

        for (int r = 0; r < routes.length; r++) {
            // 3-5 buses per route
            int busesPerRoute = (r % 3) + 3;

            for (int t = 0; t < busesPerRoute; t++) {
                int hour = 5 + (t * 3); // Spread departures
                String depTime = (hour < 24) ? String.format("%02d:00", hour) : String.format("%02d:00", hour - 24);
                int arrHour = hour + Integer.parseInt(routes[r].getEstimatedDuration().split(" ")[0]);
                String arrTime = (arrHour < 24) ? String.format("%02d:00", arrHour) : String.format("%02d:00", arrHour - 24);

                BusSchedule schedule = new BusSchedule();
                schedule.setBus(buses[busIdx % buses.length]);
                schedule.setRoute(routes[r]);
                schedule.setDepartureTime(LocalTime.parse(depTime));
                schedule.setArrivalTime(LocalTime.parse(arrTime));
                schedule.setIsActive(true);
                schedules.add(schedule);

                busIdx++;
            }
        }

        scheduleRepository.saveAll(schedules);
        System.out.println("✓ " + schedules.size() + " schedules created");
    }

    private void createUser(String username, String email, String fullName, String role, String phone) {
        User user = new User();
        user.setUsername(username);
        user.setEmail(email);
        user.setPassword(passwordEncoder.encode("password"));
        user.setFullName(fullName);
        user.setRole(role);
        user.setPhoneNumber(phone);
        userRepository.save(user);
    }

    private Bus createBus(String number, String name, int seats, String type, int price) {
        Bus bus = new Bus();
        bus.setBusNumber(number);
        bus.setBusName(name);
        bus.setTotalSeats(seats);
        bus.setBusType(type);
        bus.setPricePerSeat(new BigDecimal(price * 10));
        bus.setIsActive(true);
        return busRepository.save(bus);
    }

    private BusRoute createRoute(String from, String to, String distance, String duration) {
        BusRoute route = new BusRoute();
        route.setFromCity(from);
        route.setToCity(to);
        route.setDistance(distance);
        route.setEstimatedDuration(duration);
        return routeRepository.save(route);
    }
}
