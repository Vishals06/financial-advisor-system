package com.smartfinancial.service.impl;

import java.util.List;

import org.springframework.stereotype.Service;

import com.smartfinancial.dto.FinancialGoalRequest;
import com.smartfinancial.entity.FinancialGoal;
import com.smartfinancial.entity.User;
import com.smartfinancial.repository.FinancialGoalRepository;
import com.smartfinancial.repository.UserRepository;
import com.smartfinancial.service.FinancialGoalService;

@Service
public class FinancialGoalServiceImpl implements FinancialGoalService {

    private final FinancialGoalRepository financialGoalRepository;
    private final UserRepository userRepository;

    public FinancialGoalServiceImpl(
            FinancialGoalRepository financialGoalRepository,
            UserRepository userRepository) {

        this.financialGoalRepository = financialGoalRepository;
        this.userRepository = userRepository;
    }

    @Override
    public FinancialGoal addGoal(FinancialGoalRequest request, String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        FinancialGoal goal = new FinancialGoal();

        goal.setUser(user);
        goal.setGoalName(request.getGoalName());
        goal.setTargetAmount(request.getTargetAmount());
        goal.setCurrentAmount(request.getCurrentAmount());
        goal.setTargetDate(request.getTargetDate());

        return financialGoalRepository.save(goal);
    }

    @Override
    public List<FinancialGoal> getGoals(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return financialGoalRepository.findByUserUserId(user.getUserId());
    }

    @Override
    public void deleteGoal(Long goalId, String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        FinancialGoal goal = financialGoalRepository.findById(goalId)
                .orElseThrow(() -> new RuntimeException("Goal not found"));

        if (!goal.getUser().getUserId().equals(user.getUserId())) {
            throw new RuntimeException("Unauthorized");
        }

        financialGoalRepository.delete(goal);
    }



@Override
public FinancialGoal updateGoal(Long goalId, FinancialGoalRequest request, String email) {

    User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("User not found"));

    FinancialGoal goal = financialGoalRepository.findById(goalId)
            .orElseThrow(() -> new RuntimeException("Goal not found"));

    if (!goal.getUser().getUserId().equals(user.getUserId())) {
        throw new RuntimeException("Unauthorized");
    }

    goal.setGoalName(request.getGoalName());
    goal.setTargetAmount(request.getTargetAmount());
    goal.setCurrentAmount(request.getCurrentAmount());
    goal.setTargetDate(request.getTargetDate());

    return financialGoalRepository.save(goal);
}


}