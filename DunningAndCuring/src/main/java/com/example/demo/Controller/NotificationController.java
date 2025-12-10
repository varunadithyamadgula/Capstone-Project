package com.example.demo.Controller;

import com.example.demo.Model.Notification;
import com.example.demo.Model.Customer;
import com.example.demo.Repo.NotificationRepository;
import com.example.demo.Service.NotificationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/notifications")
@CrossOrigin(origins = "http://localhost:5173")

public class NotificationController {

    @Autowired
    private NotificationService notificationService;

    @Autowired
    private NotificationRepository notificationRepository;

    // 🔹 Manual trigger for testing notifications
    @PostMapping("/send")
    public String sendNotification(
            @RequestParam int customerId,
            @RequestParam String channel,
            @RequestParam String message
    ) {
        Customer customer = new Customer();
        customer.setId(customerId);
        notificationService.sendNotification(customer, channel, message);
        return "✅ Notification sent successfully.";
    }

    // 🔹 Get all notifications (Admin view)
    @GetMapping
    public List<Notification> getAllNotifications() {
        return notificationRepository.findAll();
    }
}
