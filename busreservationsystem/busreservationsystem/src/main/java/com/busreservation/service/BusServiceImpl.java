package com.busreservation.service;

import com.busreservation.dto.BusDto;
import com.busreservation.dto.BusRouteDto;
import com.busreservation.dto.BusScheduleDto;
import com.busreservation.model.Bus;
import com.busreservation.model.BusRoute;
import com.busreservation.model.BusSchedule;
import com.busreservation.model.repository.BusRepository;
import com.busreservation.model.repository.BusRouteRepository;
import com.busreservation.model.repository.BusScheduleRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class BusServiceImpl implements BusService {

    @Autowired
    private BusRouteRepository routeRepo;

    @Autowired
    private BusScheduleRepository scheduleRepo;

    @Autowired
    private BusRepository busRepo;

    @Override
    public List<BusRouteDto> getAllRoutes() {
        // We need to get all routes, so we must use a method that does that.
        // The new method only finds specific routes.
        // We'll use the built-in findAll() from JpaRepository.
        return routeRepo.findAll().stream()
                .map(this::convertToRouteDto)
                .collect(Collectors.toList());
    }

    @Override
    public List<BusScheduleDto> getSchedules(String from, String to) {
        // ✅ UPDATED this line to use the new method
        List<BusRoute> routes = routeRepo.findByFromCityIgnoreCaseAndToCityIgnoreCase(from, to);

        return scheduleRepo.findByRouteInAndIsActiveTrue(routes).stream()
                .map(this::convertToScheduleDto)
                .collect(Collectors.toList());
    }

    // --- Helper methods to convert to DTOs ---

    private BusRouteDto convertToRouteDto(BusRoute route) {
        BusRouteDto dto = new BusRouteDto();
        dto.setId(route.getId());
        dto.setFromCity(route.getFromCity());
        dto.setToCity(route.getToCity());
        return dto;
    }

    private BusScheduleDto convertToScheduleDto(BusSchedule schedule) {
        BusScheduleDto scheduleDto = new BusScheduleDto();
        scheduleDto.setId(schedule.getId());
        scheduleDto.setDepartureTime(schedule.getDepartureTime());
        scheduleDto.setArrivalTime(schedule.getArrivalTime());

        BusDto busDto = new BusDto();
        Bus bus = schedule.getBus();
        busDto.setBusName(bus.getBusName());
        busDto.setBusNumber(bus.getBusNumber());
        busDto.setBusType(bus.getBusType());
        busDto.setTotalSeats(bus.getTotalSeats());
        busDto.setPricePerSeat(bus.getPricePerSeat());

        scheduleDto.setBus(busDto);
        scheduleDto.setRoute(convertToRouteDto(schedule.getRoute()));

        return scheduleDto;
    }
}