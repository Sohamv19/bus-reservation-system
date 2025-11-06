package com.busreservation.service;

import com.busreservation.dto.BusRouteDto;
import com.busreservation.dto.BusScheduleDto;
import java.util.List;

public interface BusService {
    List<BusRouteDto> getAllRoutes();
    List<BusScheduleDto> getSchedules(String from, String to);
}