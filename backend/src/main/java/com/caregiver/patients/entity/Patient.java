package com.caregiver.patients.entity;

import com.caregiver.common.BaseEntity;
import com.caregiver.common.enums.CareType;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "patients")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Patient extends BaseEntity {
    
    @Column(nullable = false)
    private Long customerId;
    
    @Column(nullable = false)
    private String name;
    
    @Column(nullable = false)
    private Integer age;
    
    @Column(nullable = false)
    private String sex;
    
    @Column(columnDefinition = "TEXT")
    private String conditionDescription;
    
    @Column(columnDefinition = "TEXT", name = "health_history")
    private String healthHistory;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, name = "care_type")
    private CareType careType;
    
    @Column(nullable = false)
    private String address;
    
    @Column(nullable = false, name = "emergency_contact_name")
    private String emergencyContactName;
    
    @Column(nullable = false, name = "emergency_contact_number")
    private String emergencyContactNumber;
}









