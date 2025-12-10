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
public class Payment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int paymentId;

    @ManyToOne
    @JoinColumn(name = "id")
    private Customer customer;

    private String transactionId;
    private double amountPaid;
    private LocalDateTime paymentDate;

    @ManyToOne
    @JoinColumn(name = "billId")
    private Bill bill;

    private boolean partial; // currently always false
}
