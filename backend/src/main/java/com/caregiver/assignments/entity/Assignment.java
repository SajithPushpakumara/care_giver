package com.caregiver.assignments.entity;

import com.caregiver.common.BaseEntity;
import com.caregiver.common.enums.AssignmentStatus;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Table(name = "assignments")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Assignment extends BaseEntity {
    
    @Column(nullable = false, name = "care_request_id")
    private Long careRequestId;
    
    @Column(nullable = false, name = "caregiver_id")
    private Long caregiverId;
    
    @Column(nullable = false, name = "assigned_by")
    private Long assignedBy;
    
    @Column(nullable = false, name = "start_date")
    private LocalDate startDate;
    
    @Column(nullable = false, name = "end_date")
    private LocalDate endDate;
    
    @Column(name = "agreed_daily_rate", precision = 10, scale = 2)
    private BigDecimal agreedDailyRate;
    
    @Column(name = "agreed_package_amount", precision = 10, scale = 2)
    private BigDecimal agreedPackageAmount;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    @Builder.Default
    private AssignmentStatus status = AssignmentStatus.ASSIGNED;
}









