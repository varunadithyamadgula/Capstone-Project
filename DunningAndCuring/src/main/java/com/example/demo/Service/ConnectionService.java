package com.example.demo.Service;

import java.time.LocalDateTime;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.example.demo.Model.Connection;
import com.example.demo.Model.Customer;
import com.example.demo.Model.Plan;
import com.example.demo.Repo.ConnectionRepository;
import com.example.demo.Repo.CustomerRepository;
import com.example.demo.Repo.PlanRepository;
import com.example.demo.Repo.BillRepository;
import com.example.demo.Repo.PaymentRepository;
import com.example.demo.exception.PlanNotFoundException;
import com.example.demo.exception.ResourceNotFoundException;

@Service
public class ConnectionService {
    private ConnectionRepository connectionRepository;
    private CustomerRepository customerRepository;
    private PlanRepository planRepository;
    private BillRepository billRepository;
    private PaymentRepository paymentRepository;
    
    public ConnectionService(ConnectionRepository connectionRepository,
                             CustomerRepository customerRepository,
                             PlanRepository planRepository,
                             BillRepository billRepository,
                             PaymentRepository paymentRepository) {
        this.connectionRepository = connectionRepository;
        this.customerRepository = customerRepository;
        this.planRepository = planRepository;
        this.billRepository = billRepository;
        this.paymentRepository = paymentRepository;
    }
    
    public Connection createconnection(int id, int planId) {
        Customer customer = customerRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Customer Not found with id:" + id));
        Plan plan = planRepository.findById(planId)
                .orElseThrow(() -> new PlanNotFoundException("Plan Not found with ID:" + planId));
        Connection connection = new Connection();
        connection.setCustomer(customer);
        connection.setPlan(plan);
        connection.setConnectionNumber("CONN-" + System.currentTimeMillis()); 
        connection.setStatus(Connection.ServiceStatus.ACTIVE);
        connection.setActivationDate(LocalDateTime.now());
        connection.setOutstandingAmount(0);
        connection.setOverdueDays(0);
        connection.setDunningStage(Connection.DunningStage.NONE);
        return connectionRepository.save(connection);
    }
    
    public List<Connection> getConnectionsByCustomer(int id) {
        return connectionRepository.findByCustomer_Id(id);
    }
    
    public List<Connection> getAllConnections() {
        return connectionRepository.findAll();
    }
    
    @Transactional
    public void deleteConnection(int connectionId) {
        Connection connection = connectionRepository.findById(connectionId)
                .orElseThrow(() -> new ResourceNotFoundException("Connection not found with ID: " + connectionId));
        
        // Delete all bills and their payments for this connection
        billRepository.findByConnection(connection).forEach(bill -> {
            // Delete payments for this bill
            paymentRepository.findByBill_BillId(bill.getBillId()).forEach(payment -> {
                paymentRepository.delete(payment);
            });
            // Delete the bill
            billRepository.delete(bill);
        });
        
        // Now delete the connection
        connectionRepository.delete(connection);
    }
    
    public void unsubscribeConnection(int connectionId) {
        Connection connection = connectionRepository.findById(connectionId)
                .orElseThrow(() -> new ResourceNotFoundException("Connection not found with ID: " + connectionId));
        
        connection.setStatus(Connection.ServiceStatus.UNSUBSCRIBED);
        connectionRepository.save(connection);
    }
    
    public Connection getConnectionById(int connectionId) {
        return connectionRepository.findById(connectionId)
                .orElseThrow(() -> new ResourceNotFoundException("Connection not found with ID: " + connectionId));
    }
}