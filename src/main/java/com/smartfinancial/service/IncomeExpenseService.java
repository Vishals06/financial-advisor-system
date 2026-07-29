package com.smartfinancial.service;

import java.util.List;

import com.smartfinancial.dto.IncomeExpenseRequest;
import com.smartfinancial.entity.IncomeExpense;

public interface IncomeExpenseService {

    IncomeExpense addTransaction(IncomeExpenseRequest request, String email);

    List<IncomeExpense> getAllTransactions(String email);

    void deleteTransaction(Long transactionId, String email);

    IncomeExpense updateTransaction(Long id, IncomeExpenseRequest request);
}