package com.thana.busreservation.service;

import com.thana.busreservation.Dto.ticketInfo;
import com.thana.busreservation.repo.TicketRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class TicketService {
    @Autowired
    TicketRepo repo;

    @Autowired
    BusService b_service;

    public ticketInfo book(ticketInfo vals) {
        int cap = b_service.getCapacity(vals.getB_id());
        if(cap >= vals.getSeat()){
            repo.save(vals);
            return vals;
        }
        return null;
    }

    public ticketInfo retrive(int u_id) {
        return repo.retrive(u_id);
    }

    public int cancelTicket(ticketInfo vals) {
        int val = repo.cancelTicket(vals.getU_id(),vals.getB_id());

        if(val == 0) {return 0;}
        return 1;
    }
}
