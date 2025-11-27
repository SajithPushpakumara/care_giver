package com.caregiver.requests.controller;

import com.caregiver.common.enums.CareRequestStatus;
import com.caregiver.customers.repository.CustomerRepository;
import com.caregiver.customers.entity.Customer;
import com.caregiver.requests.entity.CareRequest;
import com.caregiver.requests.service.CareRequestService;
import com.caregiver.users.entity.User;
import com.caregiver.users.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class CareRequestController {

    private final CareRequestService careRequestService;
    private final CustomerRepository customerRepository;
    private final UserRepository userRepository;

    // Admin endpoints
    @GetMapping("/admin/requests")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<CareRequest>> getAllCareRequests(
            @RequestParam(required = false) String status,
            @RequestParam(required = false) Long customerId
    ) {
        List<CareRequest> requests;
        if (status != null) {
            requests = careRequestService.getCareRequestsByStatus(CareRequestStatus.valueOf(status));
        } else {
            requests = careRequestService.getAllCareRequests();
        }
        // TODO: Filter by customerId if provided
        return ResponseEntity.ok(requests);
    }

    @GetMapping("/admin/requests/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<CareRequest> getCareRequestById(@PathVariable Long id) {
        return careRequestService.getCareRequestById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Customer endpoints
    @GetMapping("/customer/requests")
    @PreAuthorize("hasRole('CUSTOMER')")
    public ResponseEntity<List<CareRequest>> getMyCareRequests(Authentication authentication) {
        String email = authentication.getName();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        Customer customer = customerRepository.findByUserId(user.getId())
                .orElseThrow(() -> new RuntimeException("Customer profile not found"));
        
        return ResponseEntity.ok(careRequestService.getCareRequestsByCustomer(customer.getId()));
    }

    @GetMapping("/care-requests/{id}")
    public ResponseEntity<CareRequest> getCareRequest(@PathVariable Long id) {
        return careRequestService.getCareRequestById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/customer/requests")
    @PreAuthorize("hasRole('CUSTOMER')")
    public ResponseEntity<CareRequest> createCareRequest(
            @RequestBody CareRequest careRequest,
            Authentication authentication
    ) {
        String email = authentication.getName();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        Customer customer = customerRepository.findByUserId(user.getId())
                .orElseThrow(() -> new RuntimeException("Customer profile not found"));
        
        return ResponseEntity.ok(careRequestService.createCareRequest(customer.getId(), careRequest));
    }

    @PostMapping("/care-requests/{id}/cancel")
    @PreAuthorize("hasRole('CUSTOMER')")
    public ResponseEntity<CareRequest> cancelCareRequest(
            @PathVariable Long id,
            Authentication authentication
    ) {
        String email = authentication.getName();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        Customer customer = customerRepository.findByUserId(user.getId())
                .orElseThrow(() -> new RuntimeException("Customer profile not found"));
        
        return ResponseEntity.ok(careRequestService.cancelCareRequest(id, customer.getId()));
    }
}

