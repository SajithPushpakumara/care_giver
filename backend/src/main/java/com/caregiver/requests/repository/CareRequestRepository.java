package com.caregiver.requests.repository;

import com.caregiver.common.enums.CareRequestStatus;
import com.caregiver.requests.entity.CareRequest;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CareRequestRepository extends JpaRepository<CareRequest, Long> {
    List<CareRequest> findByCustomerId(Long customerId);
    List<CareRequest> findByStatus(CareRequestStatus status);
    List<CareRequest> findByCustomerIdAndStatus(Long customerId, CareRequestStatus status);
    Optional<CareRequest> findByIdAndCustomerId(Long id, Long customerId);
}

