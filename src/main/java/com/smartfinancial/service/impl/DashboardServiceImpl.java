package com.smartfinancial.service.impl;

import java.math.BigDecimal;

import org.springframework.stereotype.Service;

import com.smartfinancial.dto.DashboardResponse;
import com.smartfinancial.entity.User;
import com.smartfinancial.repository.FinancialGoalRepository;
import com.smartfinancial.repository.IncomeExpenseRepository;
import com.smartfinancial.repository.NotificationRepository;
import com.smartfinancial.repository.ReminderRepository;
import com.smartfinancial.repository.UserRepository;
import com.smartfinancial.service.DashboardService;

@Service
public class DashboardServiceImpl implements DashboardService {

    private final IncomeExpenseRepository incomeExpenseRepository;
    private final UserRepository userRepository;
    private final FinancialGoalRepository financialGoalRepository;
    private final ReminderRepository reminderRepository;
    private final NotificationRepository notificationRepository;

    public DashboardServiceImpl(
            IncomeExpenseRepository incomeExpenseRepository,
            UserRepository userRepository,
            FinancialGoalRepository financialGoalRepository,
            ReminderRepository reminderRepository,
            NotificationRepository notificationRepository) {

        this.incomeExpenseRepository = incomeExpenseRepository;
        this.userRepository = userRepository;
        this.financialGoalRepository = financialGoalRepository;
        this.reminderRepository = reminderRepository;
        this.notificationRepository = notificationRepository;
    }

    @Override
    public DashboardResponse getDashboard(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        BigDecimal totalIncome = incomeExpenseRepository.getTotalIncome(user.getUserId());
        BigDecimal totalExpense = incomeExpenseRepository.getTotalExpense(user.getUserId());

        if (totalIncome == null)
            totalIncome = BigDecimal.ZERO;

        if (totalExpense == null)
            totalExpense = BigDecimal.ZERO;

        BigDecimal balance = totalIncome.subtract(totalExpense);

        DashboardResponse response = new DashboardResponse();

        response.setTotalIncome(totalIncome);
        response.setTotalExpense(totalExpense);
        response.setBalance(balance);

        response.setGoalCount((int) financialGoalRepository.countByUserUserId(user.getUserId()));
        response.setReminderCount((int) reminderRepository.countByUser(user));
        response.setNotificationCount((int) notificationRepository.countByUser(user));

        int score = 100;

        if (totalIncome.compareTo(BigDecimal.ZERO) > 0) {

            BigDecimal expensePercentage = totalExpense
                    .multiply(BigDecimal.valueOf(100))
                    .divide(totalIncome, 2, java.math.RoundingMode.HALF_UP);

            if (expensePercentage.compareTo(BigDecimal.valueOf(90)) > 0)
                score -= 30;
            else if (expensePercentage.compareTo(BigDecimal.valueOf(70)) > 0)
                score -= 15;
        }

        if (balance.compareTo(BigDecimal.ZERO) <= 0)
            score -= 20;

        if (response.getReminderCount() > 5)
            score -= 10;

        if (score < 0)
            score = 0;

        response.setHealthScore(score);

        return response;
    }
}