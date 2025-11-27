package com.caregiver.dashboard.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CaregiverDashboardStats {
    private int totalAssignments;
    private int activeAssignments;
    private int completedAssignments;
}

