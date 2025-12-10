package com.example.demo.Repo;

import com.example.demo.Model.DunningRule;
import com.example.demo.Model.Plan;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface DunningRuleRepository extends JpaRepository<DunningRule, Integer> {

    // ✅ Correct lookup by Plan.BillingType
    DunningRule findTopByCustomerTypeAndTriggerDayLessThanEqualOrderByTriggerDayDesc(
            Plan.BillingType customerType, int overdueDays
    );

    // ✅ Fallback rule when customerType = null
    DunningRule findTopByCustomerTypeIsNullAndTriggerDayLessThanEqualOrderByTriggerDayDesc(
            int overdueDays
    );
}
