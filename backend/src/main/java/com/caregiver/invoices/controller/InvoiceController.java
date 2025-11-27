package com.caregiver.invoices.controller;

import com.caregiver.common.enums.PaymentStatus;
import com.caregiver.invoices.entity.Invoice;
import com.caregiver.invoices.service.InvoiceService;
import com.caregiver.users.entity.User;
import com.caregiver.users.repository.UserRepository;
import com.caregiver.customers.repository.CustomerRepository;
import com.caregiver.customers.entity.Customer;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class InvoiceController {

    private final InvoiceService invoiceService;
    private final UserRepository userRepository;
    private final CustomerRepository customerRepository;

    // Admin endpoints
    @GetMapping("/admin/invoices")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<Invoice>> getAllInvoices(
            @RequestParam(required = false) String paymentStatus,
            @RequestParam(required = false) Long customerId
    ) {
        List<Invoice> invoices;
        if (paymentStatus != null) {
            invoices = invoiceService.getInvoicesByPaymentStatus(PaymentStatus.valueOf(paymentStatus));
        } else {
            invoices = invoiceService.getAllInvoices();
        }
        // TODO: Filter by customerId if provided
        return ResponseEntity.ok(invoices);
    }

    @GetMapping("/admin/invoices/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Invoice> getInvoiceById(@PathVariable Long id) {
        return invoiceService.getInvoiceById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/admin/invoices/generate/request/{careRequestId}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Invoice> generateInvoiceForRequest(@PathVariable Long careRequestId) {
        return ResponseEntity.ok(invoiceService.generateInvoiceForCareRequest(careRequestId));
    }

    @PostMapping("/admin/invoices/generate/assignment/{assignmentId}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Invoice> generateInvoiceForAssignment(@PathVariable Long assignmentId) {
        return ResponseEntity.ok(invoiceService.generateInvoiceForAssignment(assignmentId));
    }

    @PatchMapping("/admin/invoices/{id}/payment")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Invoice> updatePaymentStatus(
            @PathVariable Long id,
            @RequestBody Map<String, Object> request
    ) {
        PaymentStatus paymentStatus = PaymentStatus.valueOf(request.get("paymentStatus").toString());
        LocalDate paymentDate = request.containsKey("paymentDate") 
                ? LocalDate.parse(request.get("paymentDate").toString())
                : null;
        
        return ResponseEntity.ok(invoiceService.updatePaymentStatus(id, paymentStatus, paymentDate));
    }

    // Customer endpoints
    @GetMapping("/customer/invoices")
    @PreAuthorize("hasRole('CUSTOMER')")
    public ResponseEntity<List<Invoice>> getMyInvoices(Authentication authentication) {
        String email = authentication.getName();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        Customer customer = customerRepository.findByUserId(user.getId())
                .orElseThrow(() -> new RuntimeException("Customer profile not found"));
        
        return ResponseEntity.ok(invoiceService.getInvoicesByCustomer(customer.getId()));
    }

    @GetMapping("/invoices/{id}")
    public ResponseEntity<Invoice> getInvoice(@PathVariable Long id) {
        return invoiceService.getInvoiceById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}

