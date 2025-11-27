package com.caregiver.caregivers.controller;

import com.caregiver.caregivers.entity.Caregiver;
import com.caregiver.caregivers.service.CaregiverService;
import com.caregiver.users.entity.User;
import com.caregiver.users.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.Map;

@RestController
@RequestMapping("/api/caregiver")
@RequiredArgsConstructor
public class CaregiverProfileController {

    private final CaregiverService caregiverService;
    private final UserRepository userRepository;

    @GetMapping("/profile")
    @PreAuthorize("hasRole('CAREGIVER')")
    public ResponseEntity<Caregiver> getMyProfile(Authentication authentication) {
        String email = authentication.getName();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        return caregiverService.getCaregiverByUserId(user.getId())
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/profile")
    @PreAuthorize("hasRole('CAREGIVER')")
    public ResponseEntity<Caregiver> updateMyProfile(
            @RequestBody Map<String, Object> updates,
            Authentication authentication
    ) {
        String email = authentication.getName();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        Caregiver caregiver = caregiverService.getCaregiverByUserId(user.getId())
                .orElseThrow(() -> new RuntimeException("Caregiver profile not found"));
        
        return ResponseEntity.ok(caregiverService.updateCaregiverProfile(caregiver.getId(), updates));
    }

    @PostMapping("/profile/documents")
    @PreAuthorize("hasRole('CAREGIVER')")
    public ResponseEntity<Caregiver> uploadDocument(
            @RequestParam("file") MultipartFile file,
            @RequestParam("documentType") String documentType,
            Authentication authentication
    ) {
        String email = authentication.getName();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        Caregiver caregiver = caregiverService.getCaregiverByUserId(user.getId())
                .orElseThrow(() -> new RuntimeException("Caregiver profile not found"));
        
        // TODO: Implement file upload to storage (S3, local filesystem, etc.)
        // For now, return the caregiver profile
        // In production, you would:
        // 1. Upload file to storage
        // 2. Get file URL
        // 3. Update caregiver entity with the URL based on documentType
        
        return ResponseEntity.ok(caregiver);
    }
}

