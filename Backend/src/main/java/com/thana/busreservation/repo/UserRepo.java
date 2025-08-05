package com.thana.busreservation.repo;

import com.thana.busreservation.model.Userdet;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepo extends JpaRepository<Userdet, String> {

    Userdet findByUsername(String username);
}
