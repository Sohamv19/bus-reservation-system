package com.busreservation.dto;

import lombok.Data;

@Data
public class BusRouteDto {
    private Long id;
    private String fromCity;
    private String toCity;
}