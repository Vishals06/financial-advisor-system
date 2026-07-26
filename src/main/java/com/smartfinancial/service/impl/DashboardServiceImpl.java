package com.smartfinancial.service.impl;

import java.math.BigDecimal;

import org.springframework.stereotype.Service;

import com.smartfinancial.dto.DashboardResponse;
import com.smartfinancial.entity.User;
import com.smartfinancial.repository.IncomeExpenseRepository;
import com.smartfinancial.repository.UserRepository;
import com.smartfinancial.service.DashboardService;

@Service
public class DashboardServiceImpl implements DashboardService {

    private final IncomeExpenseRepository incomeExpenseRepository;
    private final UserRepository userRepository;

    public DashboardServiceImpl(
            IncomeExpenseRepository incomeExpenseRepository,
            UserRepository userRepository) {

        this.incomeExpenseRepository = incomeExpenseRepository;
        this.userRepository = userRepository;
    }

    @Override
    public DashboardResponse getDashboard(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        BigDecimal totalIncome =
                incomeExpenseRepository.getTotalIncome(user.getUserId());

        BigDecimal totalExpense =
                incomeExpenseRepository.getTotalExpense(user.getUserId());

        BigDecimal balance =
                totalIncome.subtract(totalExpense);

        return new DashboardResponse(
                totalIncome,
                totalExpense,
                balance
        );
    }
}