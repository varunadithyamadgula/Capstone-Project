package com.example.demo.Model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import java.time.LocalDateTime;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnore;

@Getter
@Setter
@NoArgsConstructor
@Entity
public class Customer {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private String name;
    private String email;
    private String phone;

    @Column(nullable = false)
    private String password;

    @Enumerated(EnumType.STRING)
    private BillingType billingType;   

    @Enumerated(EnumType.STRING)
    private ServiceStatus currentStatus; 

    private int overdueDays;     
    private double pendingAmount;

    @ManyToOne
    @JoinColumn(name = "plan_id")
    private Plan plan;           

    @OneToMany(mappedBy = "customer", cascade = CascadeType.ALL, orphanRemoval = true)
    @JsonIgnore
    private List<Connection> connections;

    private LocalDateTime createdAt;

    public enum BillingType { POSTPAID, PREPAID }
    public enum ServiceStatus { ACTIVE, THROTTLED, BARRED }
}