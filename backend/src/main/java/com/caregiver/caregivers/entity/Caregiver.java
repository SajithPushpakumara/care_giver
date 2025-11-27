package com.caregiver.caregivers.entity;

import com.caregiver.common.BaseEntity;
import com.caregiver.common.enums.CaregiverStatus;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "caregivers")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Caregiver extends BaseEntity {
    
    @Column(nullable = false, unique = true)
    private Long userId;
    
    @Column(nullable = false)
    private String fullName;
    
    @Column(nullable = false)
    private Integer age;
    
    private String gender;
    
    @Column(nullable = false)
    private String address;
    
    private String district;
    
    private String postalCode;
    
    @Column(nullable = false)
    private String contactNumber;
    
    private String maritalStatus;
    
    private String idType;
    
    private String idNumber;
    
    @Column(name = "id_copy_url")
    private String idCopyUrl;
    
    @Column(columnDefinition = "TEXT")
    private String qualificationSummary;
    
    private Integer experienceYears;
    
    @ElementCollection
    @CollectionTable(name = "caregiver_skills", joinColumns = @JoinColumn(name = "caregiver_id"))
    @Column(name = "skill")
    @Builder.Default
    private List<String> skills = new ArrayList<>();
    
    @ElementCollection
    @CollectionTable(name = "caregiver_languages", joinColumns = @JoinColumn(name = "caregiver_id"))
    @Column(name = "language")
    @Builder.Default
    private List<String> languages = new ArrayList<>();
    
    @Column(name = "profile_image_url")
    private String profileImageUrl;
    
    @Column(name = "cv_url")
    private String cvUrl;
    
    @Column(name = "grama_sevaka_certificate_url")
    private String gramaSevakaCertificateUrl;
    
    private String bankName;
    
    private String bankBranch;
    
    private String accountName;
    
    private String accountNumber;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    @Builder.Default
    private CaregiverStatus status = CaregiverStatus.PENDING_REVIEW;
    
    @Column(columnDefinition = "TEXT")
    private String reviewComment;
}









