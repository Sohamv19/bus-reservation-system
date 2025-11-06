package com.busreservation.dto;

import lombok.Data;
import java.math.BigDecimal;

@Data
public class BusDto {
    private String busNumber;
    private String busName;
    private Integer totalSeats;
    private BigDecimal pricePerSeat;
    private String busType;
}