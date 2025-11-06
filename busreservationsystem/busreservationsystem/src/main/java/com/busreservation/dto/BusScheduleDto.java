package com.busreservation.dto;

import lombok.Data;
import java.time.LocalTime;

@Data
public class BusScheduleDto {
    private Long id;
    private LocalTime departureTime;
    private LocalTime arrivalTime;
    private BusDto bus;
    private BusRouteDto route;
}