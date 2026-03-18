package com.indore.repo;

import com.indore.entity.User;
import jakarta.transaction.Transactional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;

public interface UserRepo extends JpaRepository<User,Integer> {
    @Modifying
    @Transactional
    @Query("DELETE FROM User u WHERE u.accountNumber = :accountNumber")
    String deleteUserByAccountNumber(int accountNumber);
}
