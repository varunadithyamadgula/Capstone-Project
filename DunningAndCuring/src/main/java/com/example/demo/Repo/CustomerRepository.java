package com.example.demo.Repo;

import com.example.demo.Model.*;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface CustomerRepository extends JpaRepository<Customer, Integer> {
    List<Customer> findByBillingType(Customer.BillingType billingType);
    Customer findByEmail(String email);
}
