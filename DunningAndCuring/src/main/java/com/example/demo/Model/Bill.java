package com.example.demo.Model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import java.time.LocalDate;

@Getter
@Setter
@NoArgsConstructor
@Entity
public class Bill {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int billId;

    @ManyToOne
    @JoinColumn(name = "connectionId")
    private Connection connection;

    private LocalDate billDate;
    private LocalDate dueDate;
    private double amount;
    private double amountPaid = 0.0;
    private boolean fullyPaid = false;

    @Enumerated(EnumType.STRING)
    private BillStatus status;

    public enum BillStatus {
        GENERATED,      // Bill created
        DUE,            // Waiting for payment
        OVERDUE,        // Due date passed
        PAID,           // Fully settled
        PARTIALLY_PAID  // Partial payment
    }

}
