package com.example.demo.Controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.demo.Model.Connection;
import com.example.demo.Service.ConnectionService;

@RestController
@RequestMapping("/connections")
@CrossOrigin(origins = "http://localhost:5173") 
public class ConnectionController {

    private final ConnectionService connectionService;

    public ConnectionController(ConnectionService connectionService) {
        this.connectionService = connectionService;
    }

    // ✅ Create new connection
    @PostMapping
    public Connection createConnection(@RequestParam int id, @RequestParam int planId) {
        return connectionService.createconnection(id, planId);
    }

    // ✅ Get all connections for a specific customer
    @GetMapping("/customer/{id}")
    public List<Connection> getConnectionsByCustomer(@PathVariable int id) {
        return connectionService.getConnectionsByCustomer(id);
    }

    // ✅ Get a specific connection by ID
    @GetMapping("/byId/{connectionId}")
    public Connection getConnectionById(@PathVariable int connectionId) {
        return connectionService.getConnectionById(connectionId);
    }
 // ✅ Delete a connection by ID
    @DeleteMapping("/{connectionId}")
    public String deleteConnection(@PathVariable int connectionId) {
        connectionService.deleteConnection(connectionId);
        return "Connection with ID " + connectionId + " has been deleted successfully.";
    }
    @DeleteMapping("/unsubscribe/{connectionId}")
    public ResponseEntity<String> unsubscribeConnection(@PathVariable int connectionId) {
        connectionService.unsubscribeConnection(connectionId);
        return ResponseEntity.ok("Connection unsubscribed successfully.");
    }


    // ✅ Get all connections (admin view)
    @GetMapping
    public List<Connection> getAllConnections() {
        return connectionService.getAllConnections();
    }
}
