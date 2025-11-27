package com.caregiver.assignments.controller;

import com.caregiver.assignments.entity.Assignment;
import com.caregiver.assignments.service.AssignmentService;
import com.caregiver.caregivers.repository.CaregiverRepository;
import com.caregiver.common.enums.AssignmentStatus;
import com.caregiver.users.entity.User;
import com.caregiver.users.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class AssignmentController {

    private final AssignmentService assignmentService;
    private final CaregiverRepository caregiverRepository;
    private final UserRepository userRepository;

    // Admin endpoints
    @GetMapping("/admin/assignments")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<Assignment>> getAllAssignments() {
        return ResponseEntity.ok(assignmentService.getAllAssignments());
    }

    @GetMapping("/admin/assignments/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Assignment> getAssignmentById(@PathVariable Long id) {
        return assignmentService.getAssignmentById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/admin/requests/{requestId}/assign")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Assignment> assignCaregiver(
            @PathVariable Long requestId,
            @RequestBody Map<String, Object> request,
            Authentication authentication
    ) {
        String email = authentication.getName();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Long caregiverId = Long.valueOf(request.get("caregiverId").toString());
        
        Assignment assignment = new Assignment();
        assignment.setStartDate(java.time.LocalDate.parse(request.get("startDate").toString()));
        assignment.setEndDate(java.time.LocalDate.parse(request.get("endDate").toString()));
        
        if (request.containsKey("agreedPackageAmount")) {
            assignment.setAgreedPackageAmount(new java.math.BigDecimal(request.get("agreedPackageAmount").toString()));
        }

        return ResponseEntity.ok(assignmentService.createAssignment(
                requestId, 
                caregiverId, 
                user.getId(), 
                assignment
        ));
    }

    @PatchMapping("/admin/assignments/{id}/status")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Assignment> updateAssignmentStatus(
            @PathVariable Long id,
            @RequestBody Map<String, String> request
    ) {
        AssignmentStatus status = AssignmentStatus.valueOf(request.get("status"));
        return ResponseEntity.ok(assignmentService.updateAssignmentStatus(id, status));
    }

    // Caregiver endpoints
    @GetMapping("/caregiver/assignments")
    @PreAuthorize("hasRole('CAREGIVER')")
    public ResponseEntity<List<Assignment>> getMyAssignments(Authentication authentication) {
        String email = authentication.getName();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        Long caregiverId = caregiverRepository.findByUserId(user.getId())
                .map(c -> c.getId())
                .orElseThrow(() -> new RuntimeException("Caregiver profile not found"));
        
        return ResponseEntity.ok(assignmentService.getAssignmentsByCaregiver(caregiverId));
    }

    @GetMapping("/assignments/{id}")
    public ResponseEntity<Assignment> getAssignment(@PathVariable Long id) {
        return assignmentService.getAssignmentById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}

