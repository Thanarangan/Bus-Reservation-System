package com.thana.busreservation.repo;

import com.thana.busreservation.Dto.ticketInfo;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.transaction.annotation.Transactional;

public interface TicketRepo  extends JpaRepository<ticketInfo, String> {
    ticketInfo save(ticketInfo vals);

    @Query(value = "select * from ticket_info where u_id =:u_id limit 1",  nativeQuery = true)
    ticketInfo retrive(@Param("u_id") int u_id);

    @Transactional
    @Modifying
    @Query(value = "delete from ticket_info where u_id =?1 and b_id =?2", nativeQuery = true)
    int cancelTicket(int uId, int bId);
}
