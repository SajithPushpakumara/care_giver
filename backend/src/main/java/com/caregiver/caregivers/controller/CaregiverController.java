package com.caregiver.caregivers.controller;

import com.caregiver.caregivers.entity.Caregiver;
import com.caregiver.caregivers.service.CaregiverService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin/caregivers")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
public class CaregiverController {

    private final CaregiverService caregiverService;

    @GetMapping
    public ResponseEntity<List<Caregiver>> getAllCaregivers(
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String district,
            @RequestParam(required = false) String search
    ) {
        List<Caregiver> caregivers = caregiverService.getAllCaregivers();
        // TODO: Apply filters
        return ResponseEntity.ok(caregivers);
    }

    @GetMapping("/pending")
    public ResponseEntity<List<Caregiver>> getPendingCaregivers() {
        return ResponseEntity.ok(caregiverService.getPendingCaregivers());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Caregiver> getCaregiverById(@PathVariable Long id) {
        return caregiverService.getCaregiverById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/{id}/approve")
    public ResponseEntity<Caregiver> approveCaregiver(
            @PathVariable Long id,
            @RequestBody(required = false) Map<String, String> body
    ) {
        String comment = body != null ? body.get("comment") : null;
        return ResponseEntity.ok(caregiverService.approveCaregiver(id, comment));
    }

    @PostMapping("/{id}/reject")
    public ResponseEntity<Caregiver> rejectCaregiver(
            @PathVariable Long id,
            @RequestBody Map<String, String> body
    ) {
        String reason = body.get("comment");
        if (reason == null || reason.trim().isEmpty()) {
            throw new RuntimeException("Rejection reason is required");
        }
        return ResponseEntity.ok(caregiverService.rejectCaregiver(id, reason));
    }

    @PostMapping("/{id}/toggle-block")
    public ResponseEntity<Caregiver> toggleBlockCaregiver(@PathVariable Long id) {
        return ResponseEntity.ok(caregiverService.toggleBlockCaregiver(id));
    }
}

