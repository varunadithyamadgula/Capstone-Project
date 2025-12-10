package com.example.demo.Service;

import com.example.demo.Model.*;
import com.example.demo.Model.Plan.BillingType;
import com.example.demo.Repo.*;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.List;

@Service
public class DunningEngineService {

    private final BillRepository billRepository;
    private final DunningRuleRepository ruleRepository;
    private final ConnectionRepository connectionRepository;
    private final DunningLogRepository logRepository;
    private final NotificationService notificationService;

    public DunningEngineService(BillRepository billRepository,
                                DunningRuleRepository ruleRepository,
                                ConnectionRepository connectionRepository,
                                DunningLogRepository logRepository,
                                NotificationService notificationService) {
        this.billRepository = billRepository;
        this.ruleRepository = ruleRepository;
        this.connectionRepository = connectionRepository;
        this.logRepository = logRepository;
        this.notificationService = notificationService;
    }

    // Auto-run every day at 2 AM
    @Scheduled(cron = "0 0 2 * * ?")
    public void runDunning() {
        processDunning();
    }

    public void processDunning() {
        List<Bill> unpaid = billRepository.findByFullyPaidFalse();

        for (Bill bill : unpaid) {
            long overdue = ChronoUnit.DAYS.between(bill.getDueDate(), LocalDate.now());
            if (overdue <= 0) continue;

            Connection conn = bill.getConnection();
            Plan plan = conn.getPlan(); // ✅ Get plan

            // ✅ Get billingType from plan
            BillingType billingType = (plan != null) ? plan.getBillingType() : null;

            DunningRule rule;

            if (billingType != null) {
                rule = ruleRepository.findTopByCustomerTypeAndTriggerDayLessThanEqualOrderByTriggerDayDesc(
                        billingType,
                        (int) overdue
                );
            } else {
                rule = ruleRepository.findTopByCustomerTypeIsNullAndTriggerDayLessThanEqualOrderByTriggerDayDesc(
                        (int) overdue
                );
            }

            if (rule == null) continue;

            applyAction(conn, rule.getAction(), rule.getNotificationType());

            DunningLog log = new DunningLog();
            log.setConnection(conn);
            log.setOverdueDays((int) overdue);
            log.setActionTaken(rule.getAction().name());
            log.setTimestamp(LocalDate.now().atStartOfDay());
            logRepository.save(log);
        }
    }

    private void applyAction(Connection conn, DunningRule.ActionType action, DunningRule.NotificationType notificationType) {
        switch (action) {
            case NOTIFY_ONLY ->
                notificationService.sendNotification(
                        conn.getCustomer(),
                        notificationType.name(),
                        "Your bill is overdue."
                );

            case THROTTLE ->
                conn.setStatus(Connection.ServiceStatus.THROTTLED);

            case BAR ->
                conn.setStatus(Connection.ServiceStatus.BARRED);

            case CURING ->
                notificationService.sendNotification(
                        conn.getCustomer(),
                        notificationType.name(),
                        "Your account has been moved to the curing phase."
                );
        }

        connectionRepository.save(conn);
    }
}
