package com.smartfinancial.controller;

import java.util.List;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import com.smartfinancial.dto.FinancialGoalRequest;
import com.smartfinancial.entity.FinancialGoal;
import com.smartfinancial.service.FinancialGoalService;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/goals")
public class FinancialGoalController {

    private final FinancialGoalService financialGoalService;

    public FinancialGoalController(FinancialGoalService financialGoalService) {
        this.financialGoalService = financialGoalService;
    }

    @PostMapping
    public FinancialGoal addGoal(
           @Valid @RequestBody FinancialGoalRequest request,
            Authentication authentication) {

        return financialGoalService.addGoal(request, authentication.getName());
    }

    @GetMapping
    public List<FinancialGoal> getGoals(Authentication authentication) {

        return financialGoalService.getGoals(authentication.getName());
    }

    @DeleteMapping("/{id}")
    public String deleteGoal(
            @PathVariable Long id,
            Authentication authentication) {

        financialGoalService.deleteGoal(id, authentication.getName());

        return "Goal Deleted Successfully";
    }


    @PutMapping("/{id}")
public FinancialGoal updateGoal(
        @PathVariable Long id,
        @Valid @RequestBody FinancialGoalRequest request,
        Authentication authentication) {

    return financialGoalService.updateGoal(id, request, authentication.getName());
}
}