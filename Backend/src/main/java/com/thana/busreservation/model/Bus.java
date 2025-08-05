package com.thana.busreservation.model;

import jakarta.persistence.Entity;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import jakarta.persistence.Id;
import org.springframework.stereotype.Component;

import java.util.Date;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
@Component
public class Bus {
    @Id
    private int id;
    private String  bus_name;
    private String from_place;
    private String to_place;
    private int capacity;
    private Date date;
}
