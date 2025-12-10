package com.example.demo.Controller;

import com.example.demo.Model.Bill;
import com.example.demo.Model.Connection;
import com.example.demo.Repo.ConnectionRepository;
import com.example.demo.Service.BillService;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/bills")
@CrossOrigin(origins = "http://localhost:5173")

public class BillController {

    private final BillService billService;
    private final ConnectionRepository connectionRepository;

    public BillController(BillService billService, ConnectionRepository connectionRepository) {
        this.billService = billService;
        this.connectionRepository = connectionRepository;
    }

    // 🔹 Generate Prepaid Bill
    @PostMapping("/generate/prepaid/{connectionId}")
    public Bill generatePrepaidBill(@PathVariable int connectionId) {
        Connection connection = connectionRepository.findById(connectionId).orElse(null);
        if (connection == null) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Connection not found");
        }
        Bill bill = billService.generatePrepaidBill(connection);
        return bill;
    }


    // 🔹 Generate Postpaid Bill
    @PostMapping("/generate/postpaid/{connectionId}")
    public String generatePostpaidBill(@PathVariable int connectionId) {
        Connection connection = connectionRepository.findById(connectionId).orElse(null);
        if (connection == null) {
            return "❌ Connection not found for ID: " + connectionId;
        }

        Bill bill = billService.generatePostpaidBill(connection);
        if (bill == null) {
            return "⚠️ Plan validity not yet ended — no bill generated.";
        }

        return "✅ Postpaid bill generated for Connection ID: " + connectionId + " | Bill ID: " + bill.getBillId();
    }

    // 🔹 Get all bills
    @GetMapping
    public List<Bill> getAllBills() {
        return billService.getAllBills();
    }

    // 🔹 Get bill by ID
    @GetMapping("/{billId}")
    public Bill getBillById(@PathVariable int billId) {
        return billService.getBillById(billId);
    }
}
