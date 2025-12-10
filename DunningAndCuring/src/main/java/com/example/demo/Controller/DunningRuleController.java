package com.example.demo.Controller;

import com.example.demo.Model.DunningRule;
import com.example.demo.Service.DunningRuleService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/dunning-rules")
@CrossOrigin(origins = "http://localhost:5173")
public class DunningRuleController {

    private final DunningRuleService dunningRuleService;

    public DunningRuleController(DunningRuleService dunningRuleService) {
        this.dunningRuleService = dunningRuleService;
    }

    @GetMapping
    public ResponseEntity<List<DunningRule>> getAllRules() {
        return ResponseEntity.ok(dunningRuleService.getAllRules());
    }

    @GetMapping("/{id}")
    public ResponseEntity<DunningRule> getRuleById(@PathVariable int id) {
        return ResponseEntity.ok(dunningRuleService.getRuleById(id));
    }

    @PostMapping
    public ResponseEntity<DunningRule> createRule(@RequestBody DunningRule rule) {
        return new ResponseEntity<>(dunningRuleService.createRule(rule), HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<DunningRule> updateRule(@PathVariable int id, @RequestBody DunningRule rule) {
        return ResponseEntity.ok(dunningRuleService.updateRule(id, rule));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteRule(@PathVariable int id) {
        dunningRuleService.deleteRule(id);
        return ResponseEntity.noContent().build();
    }
}