package com.example.demo.Model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@Entity
public class Connection {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int connectionId;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "id")
    private Customer customer;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "planId")
    private Plan plan;

    private String connectionNumber;

    @Enumerated(EnumType.STRING)
    private ServiceStatus status;

    private LocalDateTime activationDate;
    private LocalDateTime lastPaymentDate;
    private double outstandingAmount;
    private int overdueDays;

    @Enumerated(EnumType.STRING)
    private DunningStage dunningStage;

    public enum ServiceStatus {
        ACTIVE,
        THROTTLED,
        BARRED,
        DISCONNECTED,
        UNSUBSCRIBED
    }

    public enum DunningStage {
        NONE,
        REMINDER_SENT,
        BARRED,
        CURING
    }
}