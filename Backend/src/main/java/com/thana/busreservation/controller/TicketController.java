package com.thana.busreservation.controller;

import com.thana.busreservation.Dto.ticketInfo;
import com.thana.busreservation.service.TicketService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
@CrossOrigin(origins = "http://localhost:5173/")
public class TicketController {
    @Autowired
    TicketService service;

    @PostMapping("/home/book")
    public String book(@RequestBody ticketInfo vals) {
        ticketInfo info = service.book(vals);
        if(info == null) {
            return "The Bus is Full, Try Some Other Buses!!!";
        }
        return "Hey " + info.getUser_name() +" !" +
                "\nSuccessfully booked Your ticket to the " + info.getFrom_place() + "->" + info.getTo_place() +
                "\nOn the bus id " + info.getB_id();
    }

    @PostMapping("/home/retrive")
    public String retrive(@RequestBody ticketInfo vals) {
        ticketInfo info = service.retrive(vals.getU_id());

        return "Hey I have found your ticket" +
                "\nthe bus id " + info.getB_id()+
                "\nFrom "+info.getFrom_place() +" to "+info.getTo_place()+
                "\nKeep it safe " + info.getUser_name();
    }

    @PostMapping("/home/cancel")
    public String cancelTicket(@RequestBody ticketInfo vals) {
         int info = service.cancelTicket(vals);
         if(info == 0) {return "Ticket Not Found, Check the Details again!!!";}
        return "Ticket Cancelled Successfull!!!" +
                "\n UserName: " + vals.getUser_name()+
                "\nBus Id: " +vals.getB_id()+
                "\nFrom place: "+vals.getFrom_place()+
                "\nTo place: "+vals.getTo_place();
    }
}
