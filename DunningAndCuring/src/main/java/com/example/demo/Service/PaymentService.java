package com.example.demo.Service;

import com.example.demo.Model.Bill;
import com.example.demo.Model.Connection;
import com.example.demo.Model.Payment;
import com.example.demo.Repo.BillRepository;
import com.example.demo.Repo.ConnectionRepository;
import com.example.demo.Repo.PaymentRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
public class PaymentService {

    private final PaymentRepository paymentRepository;
    private final BillRepository billRepository;
    private final ConnectionRepository connectionRepository;

    public PaymentService(PaymentRepository paymentRepository,
                          BillRepository billRepository,
                          ConnectionRepository connectionRepository) {
        this.paymentRepository = paymentRepository;
        this.billRepository = billRepository;
        this.connectionRepository = connectionRepository;
    }

    public Payment makePayment(int billId, double amountPaid) {
        Bill bill = billRepository.findById(billId)
                .orElseThrow(() -> new RuntimeException("Bill not found with ID: " + billId));

        Payment payment = new Payment();
        payment.setBill(bill);
        payment.setCustomer(bill.getConnection().getCustomer());
        payment.setAmountPaid(amountPaid);
        payment.setPaymentDate(LocalDateTime.now());
        payment.setTransactionId("TXN" + UUID.randomUUID().toString().substring(0, 8).toUpperCase());
        payment.setPartial(false);

        // Update bill
        bill.setAmountPaid(amountPaid);
        bill.setFullyPaid(true);
        bill.setStatus(Bill.BillStatus.PAID);

        // Update connection
        Connection connection = bill.getConnection();
        connection.setStatus(Connection.ServiceStatus.ACTIVE);
        connection.setOutstandingAmount(0);
        connection.setOverdueDays(0);
        connection.setDunningStage(Connection.DunningStage.NONE);
        connection.setLastPaymentDate(LocalDateTime.now());

        connectionRepository.save(connection);
        billRepository.save(bill);

        return paymentRepository.save(payment);
    }


    // 🔹 Get all payments
    public List<Payment> getAllPayments() {
        return paymentRepository.findAll();
    }

    // 🔹 Get payment by ID
    public Payment getPaymentById(int paymentId) {
        return paymentRepository.findById(paymentId)
                .orElseThrow(() -> new RuntimeException("Payment not found with ID: " + paymentId));
    }
}
