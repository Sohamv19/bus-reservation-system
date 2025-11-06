package com.busreservation.busreservationsystem.dto;

import lombok.Data;

import java.time.LocalDate;

@Data
public class BusSearchDto {
    private String fromCity;
    private String toCity;
    private LocalDate travelDate;
    private Integer passengers;
}
