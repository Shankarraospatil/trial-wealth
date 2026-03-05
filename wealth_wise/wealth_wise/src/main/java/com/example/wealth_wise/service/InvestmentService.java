package com.example.wealth_wise.service;

import com.example.wealth_wise.entity.Investment;
import com.example.wealth_wise.repository.InvestmentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class InvestmentService {

    @Autowired
    private InvestmentRepository repository;

    public Double calculateTotalPortfolioValue() {
        List<Investment> investments = repository.findAll();
        // The Math: Sum of (Units * Current_Price) 
        // For now, we use amountInvested as a placeholder for value
        return investments.stream()
                .mapToDouble(inv -> inv.getAmountInvested() != null ? inv.getAmountInvested() : 0.0)
                .sum();
    }
}
