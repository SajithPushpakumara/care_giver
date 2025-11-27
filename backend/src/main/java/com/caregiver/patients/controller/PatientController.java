package com.caregiver.patients.controller;

import com.caregiver.patients.entity.Patient;
import com.caregiver.patients.service.PatientService;
import com.caregiver.customers.service.CustomerService;
import com.caregiver.customers.entity.Customer;
import com.caregiver.users.entity.User;
import com.caregiver.users.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/customer/patients")
@RequiredArgsConstructor
@PreAuthorize("hasRole('CUSTOMER')")
public class PatientController {

    private final PatientService patientService;
    private final CustomerService customerService;
    private final UserRepository userRepository;

    @GetMapping
    public ResponseEntity<List<Patient>> getMyPatients(Authentication authentication) {
        String email = authentication.getName();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        Customer customer = customerService.getCustomerByUserId(user.getId())
                .orElseThrow(() -> new RuntimeException("Customer profile not found"));
        
        return ResponseEntity.ok(patientService.getPatientsByCustomerId(customer.getId()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Patient> getPatientById(@PathVariable Long id) {
        return patientService.getPatientById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Patient> createPatient(
            @RequestBody Patient patient,
            Authentication authentication
    ) {
        String email = authentication.getName();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        Customer customer = customerService.getCustomerByUserId(user.getId())
                .orElseThrow(() -> new RuntimeException("Customer profile not found"));
        
        return ResponseEntity.ok(patientService.createPatient(customer.getId(), patient));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Patient> updatePatient(
            @PathVariable Long id,
            @RequestBody Patient patient
    ) {
        return ResponseEntity.ok(patientService.updatePatient(id, patient));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePatient(@PathVariable Long id) {
        patientService.deletePatient(id);
        return ResponseEntity.noContent().build();
    }
}
