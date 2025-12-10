package com.example.demo.Repo;
import com.example.demo.Model.Payment;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface PaymentRepository extends JpaRepository<Payment, Integer> {
    Optional<Payment> findByTransactionId(String transactionId);
    List<Payment> findByCustomer_Id(int id);
    List<Payment> findByBill_BillId(int billId);

}

