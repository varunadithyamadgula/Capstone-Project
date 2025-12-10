package com.example.demo.Service;

import com.example.demo.Model.*;
import com.example.demo.Repo.NotificationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;

@Service
public class NotificationService {

    @Autowired
    private NotificationRepository notificationRepository;

    // 🔹 Core reusable notification sender
    public void sendNotification(Customer customer, String channel, String message) {
        Notification notification = new Notification();
        notification.setCustomer(customer);
        notification.setChannel(channel);
        notification.setMessage(message);
        notification.setSentAt(LocalDateTime.now());

        boolean success = simulateSend(channel, customer, message);
        notification.setSuccess(success);

        notificationRepository.save(notification);
    }

    // 🔹 Simulate actual message sending
    private boolean simulateSend(String channel, Customer customer, String message) {
        switch (channel.toUpperCase()) {
            case "EMAIL" ->
                    System.out.println("[EMAIL] Sent to " + customer.getEmail() + ": " + message);
            case "SMS" ->
                    System.out.println("[SMS] Sent to " + customer.getPhone() + ": " + message);
            case "APP" ->
                    System.out.println("[APP NOTIFICATION] To " + customer.getName() + ": " + message);
            default ->
                    System.out.println("[UNKNOWN CHANNEL] for Customer " + customer.getId());
        }
        return true;
    }

    // 🔹 Notify when a bill is generated
    public void notifyBillGenerated(Bill bill) {
        Customer customer = bill.getConnection().getCustomer();
        String message = String.format(
                "📄 New Bill Generated!\nAmount: ₹%.2f\nDue Date: %s\nBill ID: %d",
                bill.getAmount(), bill.getDueDate(), bill.getBillId()
        );
        sendNotification(customer, "EMAIL", message);
        sendNotification(customer, "APP", message);
    }

    // 🔹 Notify when payment is successful
    public void notifyPaymentSuccess(Payment payment) {
        Customer customer = payment.getCustomer();
        String message = String.format(
                "💳 Payment Successful!\nTransaction ID: %s\nAmount Paid: ₹%.2f\nDate: %s",
                payment.getTransactionId(), payment.getAmountPaid(), payment.getPaymentDate()
        );
        sendNotification(customer, "EMAIL", message);
        sendNotification(customer, "SMS", message);
    }

    // 🔹 Notify when partial payment is made
    public void notifyPartialPayment(Payment payment, double pendingAmount) {
        Customer customer = payment.getCustomer();
        String message = String.format(
                "⚠️ Partial Payment Received!\nPaid: ₹%.2f | Pending: ₹%.2f\nTransaction ID: %s",
                payment.getAmountPaid(), pendingAmount, payment.getTransactionId()
        );
        sendNotification(customer, "SMS", message);
        sendNotification(customer, "APP", message);
    }

    // 🔹 Notify when dunning actions are applied
    public void notifyDunningAction(Customer customer, String message, String channel) {
        sendNotification(customer, channel, message);
    }

    // 🔹 Notify during curing stage
    public void notifyCuringStage(Customer customer, String message) {
        sendNotification(customer, "EMAIL", message);
        sendNotification(customer, "APP", message);
    }
}
