package com.example.demo.Controller;

import com.example.demo.Model.Customer;
import com.example.demo.Service.CustomerService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/customers")
@CrossOrigin(origins = "http://localhost:5173") 

public class CustomerController {

    private final CustomerService service;

    public CustomerController(CustomerService service) {
        this.service = service;
    }

    @PostMapping("/add")
    public ResponseEntity<Customer> addCustomer(@RequestBody Customer customer) {
        Customer savedcustomer= service.addCustomer(customer);
        return new ResponseEntity<>(savedcustomer,HttpStatus.CREATED);
    }
    
    @GetMapping("/all")
    public ResponseEntity<List<Customer>> getAllCustomers() {
        List allcustomers = service.getAllCustomers();
        return new ResponseEntity<>(allcustomers,HttpStatus.OK);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Customer> getCustomerById(@PathVariable int id) {
    	Customer customer = service.getCustomerById(id);
    	return new ResponseEntity<>(customer,HttpStatus.OK);
    }
    @PutMapping("/{id}")
    public ResponseEntity<Customer> updateCustomer(@PathVariable int id, @RequestBody Customer updatedcustomer){
    	Customer customer = service.updateCustomer(id, updatedcustomer);
    	return new ResponseEntity<>(customer,HttpStatus.OK);
    }
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteCustomer(@PathVariable int id){
    	service.deleteCustomer(id);
    	return new ResponseEntity<>("Customer deleted succesfully",HttpStatus.OK);
    }
    @PutMapping("{id}/status")
    public ResponseEntity<Customer> updateCustomerStatus(@PathVariable int id, @RequestParam String status){
    	Customer updatedcustomer = service.updateCustomerStatus(id,status);
    	return new ResponseEntity<>(updatedcustomer,HttpStatus.OK);
    }
    @GetMapping("/{id}/billing")
    public ResponseEntity<Customer> updateBillingType(@PathVariable int id,@RequestParam String billingtype){
    	Customer updatedcustomer = service.updateBillingType(id, billingtype);
    	return new ResponseEntity<>(updatedcustomer,HttpStatus.OK);
    }

    @GetMapping("/email/{email}")
    public ResponseEntity<Customer> getCustomerByEmail(@PathVariable String email) {
        Customer customer = service.getCustomerByEmail(email);
        return ResponseEntity.ok(customer);
    }
}

