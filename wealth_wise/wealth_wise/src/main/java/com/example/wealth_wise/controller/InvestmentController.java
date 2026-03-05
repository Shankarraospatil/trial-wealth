package com.example.wealth_wise.controller;



import com.example.wealth_wise.entity.Investment;
import com.example.wealth_wise.service.InvestmentService;
import com.example.wealth_wise.repository.InvestmentRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/investments")
@CrossOrigin(origins = "http://localhost:5173") // Use 5173 for Vite or 3000 for CRA
public class InvestmentController {

    @Autowired
    private InvestmentRepository repository;
    
    @Autowired
    private InvestmentService service;

    @PostMapping
    public Investment add(@RequestBody Investment investment) {
        System.out.println("Received: " + investment); // This will log data in Eclipse console
        return repository.save(investment);
    }
    
    @GetMapping
    public List<Investment> getAll() {
        return repository.findAll();
    }
    
    @GetMapping("/total-value")
    public Double getTotalValue() {
        return service.calculateTotalPortfolioValue();
    }
}