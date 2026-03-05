package com.example.wealth_wise.repository;

import com.example.wealth_wise.entity.Investment;
import org.springframework.data.jpa.repository.JpaRepository;

public interface InvestmentRepository extends JpaRepository<Investment, Long> {
}
