package com.caregiver.assignments.service;

import com.caregiver.common.enums.AssignmentStatus;
import com.caregiver.common.enums.CareRequestStatus;
import com.caregiver.assignments.entity.Assignment;
import com.caregiver.assignments.repository.AssignmentRepository;
import com.caregiver.caregivers.repository.CaregiverRepository;
import com.caregiver.requests.repository.CareRequestRepository;
import com.caregiver.requests.entity.CareRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class AssignmentService {

    private final AssignmentRepository assignmentRepository;
    private final CareRequestRepository careRequestRepository;
    private final CaregiverRepository caregiverRepository;

    public List<Assignment> getAllAssignments() {
        return assignmentRepository.findAll();
    }

    public List<Assignment> getAssignmentsByCaregiver(Long caregiverId) {
        return assignmentRepository.findByCaregiverId(caregiverId);
    }

    public Optional<Assignment> getAssignmentById(Long id) {
        return assignmentRepository.findById(id);
    }

    @Transactional
    public Assignment createAssignment(Long careRequestId, Long caregiverId, Long assignedBy, Assignment assignment) {
        // Validate care request exists and is in valid status
        CareRequest careRequest = careRequestRepository.findById(careRequestId)
                .orElseThrow(() -> new RuntimeException("Care request not found"));

        if (careRequest.getStatus() != CareRequestStatus.NEW && 
            careRequest.getStatus() != CareRequestStatus.UNDER_REVIEW) {
            throw new RuntimeException("Cannot assign caregiver to care request with status: " + careRequest.getStatus());
        }

        // Validate caregiver exists and is approved
        caregiverRepository.findById(caregiverId)
                .filter(c -> c.getStatus().name().equals("APPROVED"))
                .orElseThrow(() -> new RuntimeException("Caregiver not found or not approved"));

        // Check if assignment already exists for this request
        assignmentRepository.findByCareRequestIdAndStatus(careRequestId, AssignmentStatus.ASSIGNED)
                .ifPresent(a -> {
                    throw new RuntimeException("Assignment already exists for this care request");
                });

        assignment.setCareRequestId(careRequestId);
        assignment.setCaregiverId(caregiverId);
        assignment.setAssignedBy(assignedBy);
        assignment.setStatus(AssignmentStatus.ASSIGNED);

        // Update care request status
        careRequest.setStatus(CareRequestStatus.ASSIGNED);
        careRequestRepository.save(careRequest);

        return assignmentRepository.save(assignment);
    }

    @Transactional
    public Assignment updateAssignmentStatus(Long id, AssignmentStatus status) {
        Assignment assignment = assignmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Assignment not found"));

        assignment.setStatus(status);
        return assignmentRepository.save(assignment);
    }

    @Transactional
    public void deleteAssignment(Long id) {
        assignmentRepository.deleteById(id);
    }
}

