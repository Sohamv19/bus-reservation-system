package com.busreservation.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "passengers")
@Data
public class Passenger {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private Integer age;
    private String contact;

    @ManyToOne
    @JoinColumn(name = "booking_id")
    private Booking booking;
}
