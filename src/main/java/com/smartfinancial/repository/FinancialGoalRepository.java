package com.smartfinancial.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.smartfinancial.entity.FinancialGoal;

public interface FinancialGoalRepository extends JpaRepository<FinancialGoal, Long> {

    List<FinancialGoal> findByUserUserId(Long userId);
long countByUserUserId(Long userId);
}