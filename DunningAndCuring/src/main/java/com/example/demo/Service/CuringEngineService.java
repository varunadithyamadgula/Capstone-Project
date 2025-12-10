package com.example.demo.Service;

import com.example.demo.Model.*;
import com.example.demo.Repo.*;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class CuringEngineService {
    
    private final ConnectionRepository connectionRepository;
    private final CuringLogRepository curingLogRepository;
    private final NotificationService notificationService;
    
    public CuringEngineService(ConnectionRepository connectionRepository,
                               CuringLogRepository curingLogRepository,
                               NotificationService notificationService) {
        this.connectionRepository = connectionRepository;
        this.curingLogRepository = curingLogRepository;
        this.notificationService = notificationService;
    }
    
    @Scheduled(cron = "0 0 3 * * ?") // Run daily at 3 AM
    public void processCuring() {
        List<Connection> connections = connectionRepository.findAll();
        
        for (Connection connection : connections) {
            if (connection.getDunningStage() == Connection.DunningStage.CURING &&
                connection.getOutstandingAmount() == 0) {
                
                // Create curing log
                CuringLog log = new CuringLog();
                log.setConnection(connection);
                log.setCuringStartDate(LocalDateTime.now());
                log.setCuringEndDate(LocalDateTime.now());
                log.setAmountRecovered(connection.getOutstandingAmount());
                log.setStatus(CuringLog.CuringStatus.COMPLETED);
                log.setRemarks("Payment received, service restored");
                curingLogRepository.save(log);
                
                // Restore service
                connection.setStatus(Connection.ServiceStatus.ACTIVE);
                connection.setDunningStage(Connection.DunningStage.NONE);
                connection.setOverdueDays(0);
                connectionRepository.save(connection);
                
                // Notify customer
                String message = String.format(
                    "✅ Service Restored! Your connection %s has been reactivated. Thank you for your payment!",
                    connection.getConnectionNumber()
                );
                notificationService.sendNotification(
                    connection.getCustomer(), 
                    "EMAIL", 
                    message
                );
            }
        }
    }
    
    public List<CuringLog> getAllLogs() {
        return curingLogRepository.findAll();
    }
}
