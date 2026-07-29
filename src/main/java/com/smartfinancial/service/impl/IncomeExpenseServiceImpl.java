package com.smartfinancial.service.impl;

import java.util.List;

import org.springframework.stereotype.Service;

import com.smartfinancial.dto.IncomeExpenseRequest;
import com.smartfinancial.entity.IncomeExpense;
import com.smartfinancial.entity.User;
import com.smartfinancial.repository.IncomeExpenseRepository;
import com.smartfinancial.repository.UserRepository;
import com.smartfinancial.service.IncomeExpenseService;

@Service
public class IncomeExpenseServiceImpl implements IncomeExpenseService {

    private final IncomeExpenseRepository incomeExpenseRepository;
    private final UserRepository userRepository;

    public IncomeExpenseServiceImpl(
            IncomeExpenseRepository incomeExpenseRepository,
            UserRepository userRepository) {

        this.incomeExpenseRepository = incomeExpenseRepository;
        this.userRepository = userRepository;
    }

    @Override
    public IncomeExpense addTransaction(
            IncomeExpenseRequest request,
            String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        IncomeExpense transaction = new IncomeExpense();

        transaction.setUser(user);
        transaction.setTransactionType(request.getTransactionType());
        transaction.setCategory(request.getCategory());
        transaction.setAmount(request.getAmount());
        transaction.setDescription(request.getDescription());
        transaction.setTransactionDate(request.getTransactionDate());

        return incomeExpenseRepository.save(transaction);
    }

    @Override
    public List<IncomeExpense> getAllTransactions(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        return incomeExpenseRepository.findByUserUserId(user.getUserId());
    }

    @Override
    public void deleteTransaction(Long transactionId, String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        IncomeExpense transaction =
                incomeExpenseRepository.findById(transactionId)
                        .orElseThrow(() ->
                                new RuntimeException("Transaction not found"));

        if (!transaction.getUser().getUserId().equals(user.getUserId())) {
            throw new RuntimeException("Unauthorized");
        }

        incomeExpenseRepository.delete(transaction);
    }


@Override
public IncomeExpense updateTransaction(Long id, IncomeExpenseRequest request){

    IncomeExpense transaction = incomeExpenseRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Transaction not found"));

    transaction.setAmount(request.getAmount());
    transaction.setCategory(request.getCategory());
    transaction.setDescription(request.getDescription());
    transaction.setTransactionDate(request.getTransactionDate());
    transaction.setTransactionType(request.getTransactionType());

    return incomeExpenseRepository.save(transaction);
}



}