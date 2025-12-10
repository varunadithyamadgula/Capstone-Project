package com.example.demo.Model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@Entity
public class Plan {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int planId;

    private String planName;      // e.g., "Silver 1GB/day"
    private double dataPerDay;    // e.g., 1 GB/day
    private double monthlyCharge; // e.g., ₹249
    private int validityDays;     // 28 or 30 days
    private String speed;         // e.g., "100 Mbps"

    @Enumerated(EnumType.STRING)
    private BillingType billingType; // PREPAID / POSTPAID

    public enum BillingType {
        PREPAID, POSTPAID
    }
}
