package com.caregiver.requests.service;

import com.caregiver.common.enums.CareRequestStatus;
import com.caregiver.customers.repository.CustomerRepository;
import com.caregiver.patients.repository.PatientRepository;
import com.caregiver.requests.entity.CareRequest;
import com.caregiver.requests.repository.CareRequestRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class CareRequestService {

    private final CareRequestRepository careRequestRepository;
    private final PatientRepository patientRepository;

    public List<CareRequest> getAllCareRequests() {
        return careRequestRepository.findAll();
    }

    public List<CareRequest> getCareRequestsByCustomer(Long customerId) {
        return careRequestRepository.findByCustomerId(customerId);
    }

    public List<CareRequest> getCareRequestsByStatus(CareRequestStatus status) {
        return careRequestRepository.findByStatus(status);
    }

    public Optional<CareRequest> getCareRequestById(Long id) {
        return careRequestRepository.findById(id);
    }

    public Optional<CareRequest> getCareRequestByIdAndCustomer(Long id, Long customerId) {
        return careRequestRepository.findByIdAndCustomerId(id, customerId);
    }

    @Transactional
    public CareRequest createCareRequest(Long customerId, CareRequest careRequest) {
        // Validate patient belongs to customer
        patientRepository.findById(careRequest.getPatientId())
                .filter(p -> p.getCustomerId().equals(customerId))
                .orElseThrow(() -> new RuntimeException("Patient not found or does not belong to customer"));

        careRequest.setCustomerId(customerId);
        careRequest.setStatus(CareRequestStatus.NEW);
        return careRequestRepository.save(careRequest);
    }

    @Transactional
    public CareRequest updateCareRequestStatus(Long id, CareRequestStatus status) {
        CareRequest careRequest = careRequestRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Care request not found"));
        careRequest.setStatus(status);
        return careRequestRepository.save(careRequest);
    }

    @Transactional
    public CareRequest cancelCareRequest(Long id, Long customerId) {
        CareRequest careRequest = careRequestRepository.findByIdAndCustomerId(id, customerId)
                .orElseThrow(() -> new RuntimeException("Care request not found"));

        if (careRequest.getStatus() != CareRequestStatus.NEW && 
            careRequest.getStatus() != CareRequestStatus.UNDER_REVIEW) {
            throw new RuntimeException("Cannot cancel care request with status: " + careRequest.getStatus());
        }

        careRequest.setStatus(CareRequestStatus.CANCELLED);
        return careRequestRepository.save(careRequest);
    }

    @Transactional
    public void deleteCareRequest(Long id) {
        careRequestRepository.deleteById(id);
    }
}

