package com.example.demo.Service;

import com.example.demo.Model.DunningRule;
import com.example.demo.Repo.DunningRuleRepository;
import com.example.demo.exception.ResourceNotFoundException;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DunningRuleService {

    private final DunningRuleRepository dunningRuleRepository;

    public DunningRuleService(DunningRuleRepository dunningRuleRepository) {
        this.dunningRuleRepository = dunningRuleRepository;
    }

    public List<DunningRule> getAllRules() {
        return dunningRuleRepository.findAll();
    }

    public DunningRule getRuleById(int id) {
        return dunningRuleRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Dunning Rule not found with ID: " + id));
    }

    public DunningRule createRule(DunningRule rule) {
        return dunningRuleRepository.save(rule);
    }

    public DunningRule updateRule(int id, DunningRule updatedRule) {
        DunningRule existingRule = dunningRuleRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Dunning Rule not found with ID: " + id));

        existingRule.setCustomerType(updatedRule.getCustomerType());
        existingRule.setTriggerDay(updatedRule.getTriggerDay());
        existingRule.setAction(updatedRule.getAction());
        existingRule.setNotificationType(updatedRule.getNotificationType());

        return dunningRuleRepository.save(existingRule);
    }

    public void deleteRule(int id) {
        if (!dunningRuleRepository.existsById(id)) {
            throw new ResourceNotFoundException("Dunning Rule not found with ID: " + id);
        }
        dunningRuleRepository.deleteById(id);
    }
}