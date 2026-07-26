package com.smartfinancial.service.impl;

import java.math.BigDecimal;
import java.math.RoundingMode;

import org.springframework.stereotype.Service;

import com.smartfinancial.dto.FinancialHealthResponse;
import com.smartfinancial.entity.User;
import com.smartfinancial.repository.FinancialGoalRepository;
import com.smartfinancial.repository.IncomeExpenseRepository;
import com.smartfinancial.repository.UserRepository;
import com.smartfinancial.service.FinancialHealthService;

@Service
public class FinancialHealthServiceImpl implements FinancialHealthService {

    private final UserRepository userRepository;
    private final IncomeExpenseRepository incomeExpenseRepository;
    private final FinancialGoalRepository financialGoalRepository;

    public FinancialHealthServiceImpl(
            UserRepository userRepository,
            IncomeExpenseRepository incomeExpenseRepository,
            FinancialGoalRepository financialGoalRepository) {

        this.userRepository = userRepository;
        this.incomeExpenseRepository = incomeExpenseRepository;
        this.financialGoalRepository = financialGoalRepository;
    }

    @Override
    public FinancialHealthResponse calculateHealthScore(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User Not Found"));

        BigDecimal income =
                incomeExpenseRepository.getTotalIncome(user.getUserId());

        BigDecimal expense =
                incomeExpenseRepository.getTotalExpense(user.getUserId());

        BigDecimal savings = income.subtract(expense);

        int score = 0;

        // Savings Score
        if (income.compareTo(BigDecimal.ZERO) > 0) {

            BigDecimal savingsRate =
                    savings.multiply(BigDecimal.valueOf(100))
                            .divide(income,2,RoundingMode.HALF_UP);

            if (savingsRate.compareTo(BigDecimal.valueOf(30)) >= 0)
                score += 40;
            else if (savingsRate.compareTo(BigDecimal.valueOf(20)) >= 0)
                score += 30;
            else if (savingsRate.compareTo(BigDecimal.valueOf(10)) >= 0)
                score += 20;
            else
                score += 10;
        }
 

        // Expense Control
        if (expense.compareTo(income) <= 0)
            score += 20;
        else
            score += 5;

        // Goal Score
        long goals =
                financialGoalRepository.countByUserUserId(user.getUserId());

        if (goals > 0)
            score += 20;

        // Emergency Fund
        if (savings.compareTo(BigDecimal.ZERO) > 0)
            score += 20;

        String rating;

        if (score >= 85)
            rating = "Excellent";
        else if (score >= 70)
            rating = "Good";
        else if (score >= 50)
            rating = "Average";
        else
            rating = "Needs Improvement";
   System.out.println("Income: " + income);
System.out.println("Expense: " + expense);
System.out.println("Savings: " + savings);
System.out.println("Goals: " + goals);
System.out.println("Final Score: " + score);


        return new FinancialHealthResponse(score, rating);


    }


}