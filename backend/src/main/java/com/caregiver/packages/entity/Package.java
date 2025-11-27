package com.caregiver.packages.entity;

import com.caregiver.common.BaseEntity;
import com.caregiver.common.enums.CareType;
import com.caregiver.common.enums.DurationType;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Entity
@Table(name = "packages")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Package extends BaseEntity {
    
    @Column(nullable = false)
    private String name;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private CareType category;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, name = "duration_type")
    private DurationType durationType;
    
    @Column(nullable = false, name = "base_price", precision = 10, scale = 2)
    private BigDecimal basePrice;
    
    @Column(columnDefinition = "TEXT")
    private String description;
    
    @Column(nullable = false)
    @Builder.Default
    private Boolean active = true;
}









