package com.smartfinancial.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import com.smartfinancial.dto.IncomeExpenseRequest;
import com.smartfinancial.entity.IncomeExpense;
import com.smartfinancial.service.IncomeExpenseService;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/transactions")
public class IncomeExpenseController {

    private final IncomeExpenseService incomeExpenseService;

    public IncomeExpenseController(
            IncomeExpenseService incomeExpenseService) {

        this.incomeExpenseService = incomeExpenseService;
    }

    @PostMapping
    public IncomeExpense addTransaction(
           @Valid @RequestBody IncomeExpenseRequest request,
            Authentication authentication) {

        return incomeExpenseService.addTransaction(
                request,
                authentication.getName());
    }

    @GetMapping
    public List<IncomeExpense> getTransactions(
            Authentication authentication) {

        return incomeExpenseService.getAllTransactions(
                authentication.getName());
    }

    @DeleteMapping("/{id}")
    public String deleteTransaction(
            @PathVariable Long id,
            Authentication authentication) {

        incomeExpenseService.deleteTransaction(
                id,
                authentication.getName());

        return "Transaction Deleted Successfully";
    }


@PutMapping("/{id}")
public ResponseEntity<IncomeExpense> updateTransaction(
        @PathVariable Long id,
        @RequestBody @Valid IncomeExpenseRequest request) {

    IncomeExpense updatedTransaction =
            incomeExpenseService.updateTransaction(id, request);

    return ResponseEntity.ok(updatedTransaction);
}


}