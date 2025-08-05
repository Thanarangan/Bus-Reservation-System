package com.thana.busreservation.controller;

import com.thana.busreservation.Dto.searchInfo;
import com.thana.busreservation.model.Bus;
import com.thana.busreservation.service.BusService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:5173/")
public class BookController {

    @Autowired
    BusService service;

    @PostMapping("/home/search")
    public List<Bus> search(@RequestBody searchInfo vals) {
        String from = vals.getFrom_place();
        String to = vals.getTo_place();
        return service.search(from, to);
    }
}
