package com.caregiver.caregivers.service;

import com.caregiver.auth.dto.RegisterCaregiverRequest;
import com.caregiver.caregivers.entity.Caregiver;
import com.caregiver.caregivers.repository.CaregiverRepository;
import com.caregiver.common.enums.CaregiverStatus;
import com.caregiver.common.enums.UserRole;
import com.caregiver.common.enums.UserStatus;
import com.caregiver.users.entity.User;
import com.caregiver.users.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class CaregiverService {

    private final CaregiverRepository caregiverRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Transactional
    public Caregiver registerCaregiver(RegisterCaregiverRequest request) {
        // Create user first
        User user = User.builder()
                .username(request.getUsername())
                .email(request.getEmail())
                .passwordHash(passwordEncoder.encode(request.getPassword()))
                .role(UserRole.CAREGIVER)
                .status(UserStatus.ACTIVE)
                .build();
        user = userRepository.save(user);

        // Create caregiver profile
        Caregiver caregiver = Caregiver.builder()
                .userId(user.getId())
                .fullName(request.getFullName())
                .age(request.getAge())
                .gender(request.getGender())
                .address(request.getAddress())
                .district(request.getDistrict())
                .postalCode(request.getPostalCode())
                .contactNumber(request.getContactNumber())
                .maritalStatus(request.getMaritalStatus())
                .idType(request.getIdType())
                .idNumber(request.getIdNumber())
                .qualificationSummary(request.getQualificationSummary())
                .experienceYears(request.getExperienceYears())
                .skills(request.getSkills())
                .languages(request.getLanguages())
                .bankName(request.getBankName())
                .bankBranch(request.getBankBranch())
                .accountName(request.getAccountName())
                .accountNumber(request.getAccountNumber())
                .status(CaregiverStatus.PENDING_REVIEW)
                .build();

        return caregiverRepository.save(caregiver);
    }

    public List<Caregiver> getAllCaregivers() {
        return caregiverRepository.findAll();
    }

    public List<Caregiver> getPendingCaregivers() {
        return caregiverRepository.findByStatus(CaregiverStatus.PENDING_REVIEW);
    }

    public Optional<Caregiver> getCaregiverById(Long id) {
        return caregiverRepository.findById(id);
    }

    @Transactional
    public Caregiver approveCaregiver(Long id, String comment) {
        Caregiver caregiver = caregiverRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Caregiver not found"));
        caregiver.setStatus(CaregiverStatus.APPROVED);
        caregiver.setReviewComment(comment);
        return caregiverRepository.save(caregiver);
    }

    @Transactional
    public Caregiver rejectCaregiver(Long id, String reason) {
        Caregiver caregiver = caregiverRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Caregiver not found"));
        caregiver.setStatus(CaregiverStatus.REJECTED);
        caregiver.setReviewComment(reason);
        return caregiverRepository.save(caregiver);
    }

    @Transactional
    public Caregiver toggleBlockCaregiver(Long id) {
        Caregiver caregiver = caregiverRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Caregiver not found"));
        
        if (caregiver.getStatus() == CaregiverStatus.APPROVED) {
            caregiver.setStatus(CaregiverStatus.BLOCKED);
        } else if (caregiver.getStatus() == CaregiverStatus.BLOCKED) {
            caregiver.setStatus(CaregiverStatus.APPROVED);
        }
        
        return caregiverRepository.save(caregiver);
    }

    public List<Caregiver> getApprovedCaregivers() {
        return caregiverRepository.findByStatus(CaregiverStatus.APPROVED);
    }

    public Optional<Caregiver> getCaregiverByUserId(Long userId) {
        return caregiverRepository.findByUserId(userId);
    }

    @Transactional
    public Caregiver updateCaregiverProfile(Long caregiverId, java.util.Map<String, Object> updates) {
        Caregiver caregiver = caregiverRepository.findById(caregiverId)
                .orElseThrow(() -> new RuntimeException("Caregiver not found"));

        // Only allow updates if status is PENDING_REVIEW or APPROVED
        if (caregiver.getStatus() == CaregiverStatus.REJECTED || 
            caregiver.getStatus() == CaregiverStatus.BLOCKED) {
            throw new RuntimeException("Cannot update profile when status is " + caregiver.getStatus());
        }

        // Update fields from the map
        if (updates.containsKey("fullName")) {
            caregiver.setFullName((String) updates.get("fullName"));
        }
        if (updates.containsKey("age")) {
            caregiver.setAge(((Number) updates.get("age")).intValue());
        }
        if (updates.containsKey("gender")) {
            caregiver.setGender((String) updates.get("gender"));
        }
        if (updates.containsKey("address")) {
            caregiver.setAddress((String) updates.get("address"));
        }
        if (updates.containsKey("district")) {
            caregiver.setDistrict((String) updates.get("district"));
        }
        if (updates.containsKey("postalCode")) {
            caregiver.setPostalCode((String) updates.get("postalCode"));
        }
        if (updates.containsKey("contactNumber")) {
            caregiver.setContactNumber((String) updates.get("contactNumber"));
        }
        if (updates.containsKey("maritalStatus")) {
            caregiver.setMaritalStatus((String) updates.get("maritalStatus"));
        }
        if (updates.containsKey("idType")) {
            caregiver.setIdType((String) updates.get("idType"));
        }
        if (updates.containsKey("idNumber")) {
            caregiver.setIdNumber((String) updates.get("idNumber"));
        }
        if (updates.containsKey("qualificationSummary")) {
            caregiver.setQualificationSummary((String) updates.get("qualificationSummary"));
        }
        if (updates.containsKey("experienceYears")) {
            caregiver.setExperienceYears(((Number) updates.get("experienceYears")).intValue());
        }
        if (updates.containsKey("skills")) {
            Object skillsObj = updates.get("skills");
            if (skillsObj instanceof String) {
                String skillsStr = (String) skillsObj;
                caregiver.setSkills(java.util.Arrays.asList(skillsStr.split(",")));
            } else if (skillsObj instanceof java.util.List) {
                caregiver.setSkills((java.util.List<String>) skillsObj);
            }
        }
        if (updates.containsKey("languages")) {
            Object languagesObj = updates.get("languages");
            if (languagesObj instanceof String) {
                String languagesStr = (String) languagesObj;
                caregiver.setLanguages(java.util.Arrays.asList(languagesStr.split(",")));
            } else if (languagesObj instanceof java.util.List) {
                caregiver.setLanguages((java.util.List<String>) languagesObj);
            }
        }
        if (updates.containsKey("bankName")) {
            caregiver.setBankName((String) updates.get("bankName"));
        }
        if (updates.containsKey("bankBranch")) {
            caregiver.setBankBranch((String) updates.get("bankBranch"));
        }
        if (updates.containsKey("accountName")) {
            caregiver.setAccountName((String) updates.get("accountName"));
        }
        if (updates.containsKey("accountNumber")) {
            caregiver.setAccountNumber((String) updates.get("accountNumber"));
        }

        return caregiverRepository.save(caregiver);
    }
}

