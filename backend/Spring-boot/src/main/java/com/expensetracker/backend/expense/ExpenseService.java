
package com.expensetracker.backend.expense;

import org.springframework.stereotype.Service;
import java.util.List;


@Service
public class ExpenseService {

    private final ExpenseRepository expenseRepository;

    public ExpenseService ( ExpenseRepository expenseRepository) {
        this.expenseRepository = expenseRepository;
    }

    public List<Expense> getAll () {
        return expenseRepository.findAll();
    }

    public Expense create (Expense expense)
    {
        return expenseRepository.save(expense);
    }
}