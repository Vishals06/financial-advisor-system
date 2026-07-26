package com.smartfinancial.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.smartfinancial.entity.IncomeExpense;
 import java.math.BigDecimal;
   import org.springframework.data.jpa.repository.Query;


public interface IncomeExpenseRepository
        extends JpaRepository<IncomeExpense, Long> {

    List<IncomeExpense> findByUserUserId(Long userId);
   

    @Query("""
       SELECT COALESCE(SUM(i.amount),0)
       FROM IncomeExpense i
       WHERE i.user.userId = :userId
       AND i.transactionType = 'INCOME'
       """)
BigDecimal getTotalIncome(Long userId);

@Query("""
       SELECT COALESCE(SUM(i.amount),0)
       FROM IncomeExpense i
       WHERE i.user.userId = :userId
       AND i.transactionType = 'EXPENSE'
       """)
BigDecimal getTotalExpense(Long userId);
}


