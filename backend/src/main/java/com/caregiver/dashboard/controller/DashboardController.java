package com.caregiver.dashboard.controller;

import com.caregiver.dashboard.dto.AdminDashboardStats;
import com.caregiver.dashboard.dto.CaregiverDashboardStats;
import com.caregiver.dashboard.dto.CustomerDashboardStats;
import com.caregiver.dashboard.service.DashboardService;
import com.caregiver.users.entity.User;
import com.caregiver.users.repository.UserRepository;
import com.caregiver.customers.repository.CustomerRepository;
import com.caregiver.customers.entity.Customer;
import com.caregiver.caregivers.repository.CaregiverRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class DashboardController {

    private final DashboardService dashboardService;
    private final UserRepository userRepository;
    private final CustomerRepository customerRepository;
    private final CaregiverRepository caregiverRepository;

    @GetMapping("/admin/dashboard")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<AdminDashboardStats> getAdminDashboard() {
        return ResponseEntity.ok(dashboardService.getAdminDashboardStats());
    }

    @GetMapping("/caregiver/dashboard")
    @PreAuthorize("hasRole('CAREGIVER')")
    public ResponseEntity<CaregiverDashboardStats> getCaregiverDashboard(Authentication authentication) {
        String email = authentication.getName();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        Long caregiverId = caregiverRepository.findByUserId(user.getId())
                .map(c -> c.getId())
                .orElseThrow(() -> new RuntimeException("Caregiver profile not found"));
        
        return ResponseEntity.ok(dashboardService.getCaregiverDashboardStats(caregiverId));
    }

    @GetMapping("/customer/dashboard")
    @PreAuthorize("hasRole('CUSTOMER')")
    public ResponseEntity<CustomerDashboardStats> getCustomerDashboard(Authentication authentication) {
        String email = authentication.getName();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        Customer customer = customerRepository.findByUserId(user.getId())
                .orElseThrow(() -> new RuntimeException("Customer profile not found"));
        
        return ResponseEntity.ok(dashboardService.getCustomerDashboardStats(customer.getId()));
    }
}

