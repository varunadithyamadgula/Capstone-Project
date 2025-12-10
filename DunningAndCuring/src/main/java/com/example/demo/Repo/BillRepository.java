package com.example.demo.Repo;
import com.example.demo.Model.Bill;
import com.example.demo.Model.Connection;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
@Repository
public interface BillRepository extends JpaRepository<Bill, Integer> {
    List<Bill> findByConnection(Connection connection);
    List<Bill> findByStatus(Bill.BillStatus status);
    List<Bill> findByStatusAndDueDateBefore(Bill.BillStatus status, java.time.LocalDate date);
    List<Bill> findByFullyPaidFalse();
}
