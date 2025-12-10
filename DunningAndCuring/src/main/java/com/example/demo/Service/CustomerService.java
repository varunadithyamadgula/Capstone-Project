package com.example.demo.Service;

import com.example.demo.Model.Customer;
import com.example.demo.Model.Connection;
import com.example.demo.Repo.CustomerRepository;
import com.example.demo.Repo.ConnectionRepository;
import com.example.demo.Repo.BillRepository;
import com.example.demo.Repo.PaymentRepository;
import com.example.demo.Repo.NotificationRepository;
import com.example.demo.exception.ResourceNotFoundException;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class CustomerService {

    private final CustomerRepository repo;
    private final ConnectionRepository connectionRepository;
    private final BillRepository billRepository;
    private final PaymentRepository paymentRepository;
    private final NotificationRepository notificationRepository;
    private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    public CustomerService(CustomerRepository repo, 
                          ConnectionRepository connectionRepository,
                          BillRepository billRepository,
                          PaymentRepository paymentRepository,
                          NotificationRepository notificationRepository) {
        this.repo = repo;
        this.connectionRepository = connectionRepository;
        this.billRepository = billRepository;
        this.paymentRepository = paymentRepository;
        this.notificationRepository = notificationRepository;
    }

    public Customer addCustomer(Customer customer) {
        customer.setCreatedAt(LocalDateTime.now());
        customer.setPassword(passwordEncoder.encode(customer.getPassword()));
        return repo.save(customer);
    }

    public List<Customer> getAllCustomers() {
        List<Customer> customer = repo.findAll();
        if(customer.isEmpty()){
            throw new ResourceNotFoundException("No customers Found");
        }
        return customer;
    }

    public Customer getCustomerById(int id) {
        return repo.findById(id)
                   .orElseThrow(()-> new ResourceNotFoundException("Customer with ID " + id + " not found"));
    }

    public Customer getCustomerByEmail(String email) {
        Customer customer = repo.findByEmail(email);
        if (customer == null) {
            throw new ResourceNotFoundException("Customer not found with email: " + email);
        }
        return customer;
    }

    public Customer updateCustomer(int id, Customer updatedCustomer) {
        return repo.findById(id).map(existing -> {
            existing.setName(updatedCustomer.getName());
            existing.setEmail(updatedCustomer.getEmail());
            existing.setPhone(updatedCustomer.getPhone());
            existing.setBillingType(updatedCustomer.getBillingType());
            existing.setCurrentStatus(updatedCustomer.getCurrentStatus());
            return repo.save(existing);
        }).orElseThrow(() -> new ResourceNotFoundException("Customer with ID " + id + " not found"));
    }

    @Transactional
    public void deleteCustomer(int id) {
        if (!repo.existsById(id)) {
            throw new ResourceNotFoundException("Customer with ID " + id + " not found");
        }
        
        // Get all connections for this customer
        List<Connection> connections = connectionRepository.findByCustomer_Id(id);
        
        // Delete related data for each connection
        for (Connection connection : connections) {
            // Delete payments for bills of this connection
            billRepository.findByConnection(connection).forEach(bill -> {
                paymentRepository.findByBill_BillId(bill.getBillId()).forEach(payment -> {
                    paymentRepository.delete(payment);
                });
                // Delete the bill
                billRepository.delete(bill);
            });
        }
        
        // Delete all notifications for this customer
        notificationRepository.findByCustomer(repo.findById(id).get()).forEach(notification -> {
            notificationRepository.delete(notification);
        });
        
        // Delete all connections (will cascade delete bills if configured)
        connections.forEach(connection -> {
            connectionRepository.delete(connection);
        });
        
        // Finally delete the customer
        repo.deleteById(id);
    }

    public Customer updateCustomerStatus(int id, String status) {
        return repo.findById(id).map(customer -> {
            try {
                customer.setCurrentStatus(Customer.ServiceStatus.valueOf(status.toUpperCase()));
            } catch (IllegalArgumentException e) {
                throw new IllegalArgumentException("Invalid service status: " + status + ". Allowed: ACTIVE, THROTTLED, BARRED");
            }
            return repo.save(customer);
        }).orElseThrow(() -> new ResourceNotFoundException("Customer with ID " + id + " not found"));
    }

   public Customer updateBillingType(int id, String billingtype) {
       return repo.findById(id).map(customer-> {
           try {
               customer.setBillingType(Customer.BillingType.valueOf(billingtype.toUpperCase()));
           }catch(IllegalArgumentException e) {
               throw new IllegalArgumentException("Invalid Billing Type : " +billingtype + "Allowed: PREPAID,POSTPAID");
           }
           return repo.save(customer);
       }).orElseThrow(()-> new ResourceNotFoundException("Customer with ID" + id +"not found"));
   }
}