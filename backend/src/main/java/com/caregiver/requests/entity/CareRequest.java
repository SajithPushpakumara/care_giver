package com.caregiver.requests.entity;

import com.caregiver.common.BaseEntity;
import com.caregiver.common.enums.CareRequestStatus;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Entity
@Table(name = "care_requests")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CareRequest extends BaseEntity {
    
    @Column(nullable = false, name = "customer_id")
    private Long customerId;
    
    @Column(nullable = false, name = "patient_id")
    private Long patientId;
    
    @Column(nullable = false, name = "package_id")
    private Long packageId;
    
    @Column(name = "caregiver_type")
    private String caregiverType;
    
    @Column(nullable = false, name = "start_date")
    private LocalDate startDate;
    
    @Column(nullable = false, name = "end_date")
    private LocalDate endDate;
    
    @Column(name = "time_slot")
    private String timeSlot;
    
    @Column(name = "service_address")
    private String serviceAddress;
    
    @Column(columnDefinition = "TEXT", name = "special_requirements")
    private String specialRequirements;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    @Builder.Default
    private CareRequestStatus status = CareRequestStatus.NEW;
}









