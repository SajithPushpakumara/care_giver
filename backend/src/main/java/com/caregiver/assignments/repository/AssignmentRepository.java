package com.caregiver.assignments.repository;

import com.caregiver.common.enums.AssignmentStatus;
import com.caregiver.assignments.entity.Assignment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface AssignmentRepository extends JpaRepository<Assignment, Long> {
    List<Assignment> findByCaregiverId(Long caregiverId);
    List<Assignment> findByCareRequestId(Long careRequestId);
    List<Assignment> findByStatus(AssignmentStatus status);
    Optional<Assignment> findByCareRequestIdAndStatus(Long careRequestId, AssignmentStatus status);
}

