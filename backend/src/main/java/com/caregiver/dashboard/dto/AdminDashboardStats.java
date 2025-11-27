package com.caregiver.dashboard.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AdminDashboardStats {
    private int totalCaregiversApproved;
    private int totalCaregiversPending;
    private int totalCaregiversRejected;
    private int totalCaregiversBlocked;
    private int totalCustomers;
    private int totalPatients;
    private int activeAssignmentsToday;
    private BigDecimal totalRevenue;
    private BigDecimal monthlyRevenue;
}

