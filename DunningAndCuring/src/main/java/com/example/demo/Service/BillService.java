package com.example.demo.Service;

import com.example.demo.Model.Bill;
import com.example.demo.Model.Connection;
import com.example.demo.Model.Customer;
import com.example.demo.Repo.BillRepository;
import com.example.demo.Repo.ConnectionRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class BillService {

    private final BillRepository billRepository;
    private final ConnectionRepository connectionRepository;

    public BillService(BillRepository billRepository, ConnectionRepository connectionRepository) {
        this.billRepository = billRepository;
        this.connectionRepository = connectionRepository;
    }

    // 🔹 Generate bill instantly (for prepaid users when they choose a plan)
    public Bill generatePrepaidBill(Connection connection) {
        Customer customer = connection.getCustomer();

        Bill bill = new Bill();
        bill.setConnection(connection);
        bill.setBillDate(LocalDate.now());
        bill.setAmount(connection.getPlan().getMonthlyCharge());
        bill.setAmountPaid(0.0);
        bill.setFullyPaid(false);
        bill.setStatus(Bill.BillStatus.GENERATED);
        bill.setDueDate(LocalDate.now());

        // Prepaid: disconnect until payment done
        connection.setStatus(Connection.ServiceStatus.DISCONNECTED);
        connectionRepository.save(connection);

        return billRepository.save(bill);
    }

    // 🔹 Generate bill automatically or manually after validity ends (for postpaid)
    public Bill generatePostpaidBill(Connection connection) {
        Customer customer = connection.getCustomer();
        int validityDays = connection.getPlan().getValidityDays();

        LocalDate planStartDate = connection.getActivationDate().toLocalDate();
        LocalDate validityEndDate = planStartDate.plusDays(validityDays);

        // Only generate bill if validity ended
        if (LocalDate.now().isBefore(validityEndDate)) {
            return null;
        }

        // Avoid duplicate bills
        List<Bill> existingBills = billRepository.findByConnection(connection);
        for (Bill existing : existingBills) {
            if (existing.getBillDate().equals(validityEndDate)) {
                return existing;
            }
        }

        Bill bill = new Bill();
        bill.setConnection(connection);
        bill.setBillDate(validityEndDate);
        bill.setDueDate(validityEndDate.plusDays(10));
        bill.setAmount(connection.getPlan().getMonthlyCharge());
        bill.setAmountPaid(0.0);
        bill.setFullyPaid(false);
        bill.setStatus(Bill.BillStatus.GENERATED);

        // Postpaid: stays active but will be cured if unpaid later
        connection.setStatus(Connection.ServiceStatus.ACTIVE);
        connectionRepository.save(connection);

        return billRepository.save(bill);
    }

    // 🔹 Get all bills
    public List<Bill> getAllBills() {
        return billRepository.findAll();
    }

    // 🔹 Get bill by ID
    public Bill getBillById(int billId) {
        return billRepository.findById(billId)
                .orElseThrow(() -> new RuntimeException("Bill not found with ID: " + billId));
    }
}
