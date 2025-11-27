package com.caregiver.patients.service;

import com.caregiver.patients.entity.Patient;
import com.caregiver.patients.repository.PatientRepository;
import com.caregiver.customers.entity.Customer;
import com.caregiver.customers.repository.CustomerRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class PatientService {

    private final PatientRepository patientRepository;
    private final CustomerRepository customerRepository;

    public List<Patient> getPatientsByCustomerId(Long customerId) {
        return patientRepository.findByCustomerId(customerId);
    }

    public Optional<Patient> getPatientById(Long id) {
        return patientRepository.findById(id);
    }

    @Transactional
    public Patient createPatient(Long customerId, Patient patient) {
        Customer customer = customerRepository.findById(customerId)
                .orElseThrow(() -> new RuntimeException("Customer not found"));
        patient.setCustomerId(customer.getId());
        return patientRepository.save(patient);
    }

    @Transactional
    public Patient updatePatient(Long id, Patient updatedPatient) {
        Patient patient = patientRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Patient not found"));
        
        patient.setName(updatedPatient.getName());
        patient.setAge(updatedPatient.getAge());
        patient.setSex(updatedPatient.getSex());
        patient.setConditionDescription(updatedPatient.getConditionDescription());
        patient.setHealthHistory(updatedPatient.getHealthHistory());
        patient.setCareType(updatedPatient.getCareType());
        patient.setAddress(updatedPatient.getAddress());
        patient.setEmergencyContactName(updatedPatient.getEmergencyContactName());
        patient.setEmergencyContactNumber(updatedPatient.getEmergencyContactNumber());
        
        return patientRepository.save(patient);
    }

    @Transactional
    public void deletePatient(Long id) {
        Patient patient = patientRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Patient not found"));
        // TODO: Check if patient is used in assignments
        patientRepository.delete(patient);
    }
}

