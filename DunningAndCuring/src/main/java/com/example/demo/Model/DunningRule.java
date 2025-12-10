package com.example.demo.Model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@Entity
public class DunningRule {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int ruleId;

    // ✅ Use Plan.BillingType instead of Customer.BillingType
    @Enumerated(EnumType.STRING)
    private Plan.BillingType customerType;

    private int triggerDay;

    @Enumerated(EnumType.STRING)
    private ActionType action; // THROTTLE, BAR, NOTIFY_ONLY, CURING

    @Enumerated(EnumType.STRING)
    private NotificationType notificationType; // SMS, EMAIL, APP

    public enum ActionType {
        THROTTLE,
        BAR,
        NOTIFY_ONLY,
        CURING
    }

    public enum NotificationType {
        SMS,
        EMAIL,
        APP
    }
}
