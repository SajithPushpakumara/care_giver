package com.caregiver.caregivers.repository;

import com.caregiver.caregivers.entity.Caregiver;
import com.caregiver.common.enums.CaregiverStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CaregiverRepository extends JpaRepository<Caregiver, Long> {
    Optional<Caregiver> findByUserId(Long userId);
    List<Caregiver> findByStatus(CaregiverStatus status);
}









