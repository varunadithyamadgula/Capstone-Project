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
public class CuringLog {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int curingLogId;
    
    @ManyToOne
    @JoinColumn(name = "connectionId")
    private Connection connection;
    
    private LocalDateTime curingStartDate;
    private LocalDateTime curingEndDate;
    private double amountRecovered;
    
    @Enumerated(EnumType.STRING)
    private CuringStatus status;
    
    private String remarks;
    
    public enum CuringStatus {
        CURING,
        COMPLETED,
        FAILED
    }
}