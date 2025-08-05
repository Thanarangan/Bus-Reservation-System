package com.thana.busreservation.repo;

import com.thana.busreservation.model.Bus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Repository
public interface BusRepo extends JpaRepository<Bus, Integer> {

    @Query(value = "SELECT * FROM bus\n" +
            "WHERE from_place ILIKE CONCAT('%', :from, '%')\n" +
            "  AND to_place ILIKE CONCAT('%', :to, '%')\n",
            nativeQuery = true)
    List<Bus> search(@Param("from") String from, @Param("to") String to);

    @Transactional
    @Modifying
    @Query(value = "UPDATE bus SET capacity = capacity - 1 WHERE id =:id AND from_place ILIKE CONCAT('%', :from, '%') AND to_place ILIKE CONCAT('%', :to, '%')", nativeQuery = true)
    void book(@Param("id") int id, @Param("from")String from, @Param("to")String to);

    @Query(value = "select capacity from bus where id =:b_id", nativeQuery = true)
    int getCapacity(@Param("b_id") int b_id);
}
