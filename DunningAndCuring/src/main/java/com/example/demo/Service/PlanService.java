package com.example.demo.Service;

import com.example.demo.exception.PlanNotFoundException;
import com.example.demo.Model.Plan;
import com.example.demo.Repo.PlanRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PlanService {

    private final PlanRepository planRepository;

    public PlanService(PlanRepository planRepository) {
        this.planRepository = planRepository;
    }

   
    public Plan createPlan(Plan plan) {
        return planRepository.save(plan);
    }

    
    public List<Plan> getAllPlans() {
        return planRepository.findAll();
    }

    
    public Plan getPlanById(int id) {
        return planRepository.findById(id)
                .orElseThrow(() -> new PlanNotFoundException("Plan not found with ID: " + id));
    }

   
    public Plan updatePlan(int id, Plan updatedPlan) {
        Plan existingPlan = planRepository.findById(id)
                .orElseThrow(() -> new PlanNotFoundException("Plan not found with ID: " + id));

        existingPlan.setPlanName(updatedPlan.getPlanName());
        existingPlan.setDataPerDay(updatedPlan.getDataPerDay());
        existingPlan.setMonthlyCharge(updatedPlan.getMonthlyCharge());
        existingPlan.setValidityDays(updatedPlan.getValidityDays());
        existingPlan.setSpeed(updatedPlan.getSpeed());
        existingPlan.setBillingType(updatedPlan.getBillingType());

        return planRepository.save(existingPlan);
    }


   
    public void deletePlan(int id) {
        if (!planRepository.existsById(id)) {
            throw new PlanNotFoundException("Plan not found with ID: " + id);
        }
        planRepository.deleteById(id);
    }
}
