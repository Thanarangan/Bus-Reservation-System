package com.thana.busreservation.service;

import com.thana.busreservation.model.Bus;
import com.thana.busreservation.repo.BusRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class BusService {

    @Autowired
    BusRepo repo;

    public List<Bus> search(String from, String to) {
        return repo.search(from, to);
    }

    public int getCapacity(int b_id) {
        return repo.getCapacity(b_id);
    }
}
