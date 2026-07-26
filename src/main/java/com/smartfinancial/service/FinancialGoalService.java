
package com.smartfinancial.service;

import java.util.List;

import com.smartfinancial.dto.FinancialGoalRequest;
import com.smartfinancial.entity.FinancialGoal;

public interface FinancialGoalService {

    FinancialGoal addGoal(FinancialGoalRequest request, String email);

    List<FinancialGoal> getGoals(String email);

    void deleteGoal(Long goalId, String email);

}