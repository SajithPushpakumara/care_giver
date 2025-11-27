package com.caregiver.customers.service;

import com.caregiver.auth.dto.RegisterCustomerRequest;
import com.caregiver.customers.entity.Customer;
import com.caregiver.customers.repository.CustomerRepository;
import com.caregiver.common.enums.UserRole;
import com.caregiver.common.enums.UserStatus;
import com.caregiver.users.entity.User;
import com.caregiver.users.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class CustomerService {

    private final CustomerRepository customerRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Transactional
    public Customer registerCustomer(RegisterCustomerRequest request) {
        // Create user first
        User user = User.builder()
                .username(request.getUsername())
                .email(request.getEmail())
                .passwordHash(passwordEncoder.encode(request.getPassword()))
                .role(UserRole.CUSTOMER)
                .status(UserStatus.ACTIVE)
                .build();
        user = userRepository.save(user);

        // Create customer profile
        Customer customer = Customer.builder()
                .userId(user.getId())
                .name(request.getName())
                .address(request.getAddress())
                .contactNumber(request.getContactNumber())
                .email(request.getEmail())
                .build();

        return customerRepository.save(customer);
    }

    public List<Customer> getAllCustomers() {
        return customerRepository.findAll();
    }

    public Optional<Customer> getCustomerById(Long id) {
        return customerRepository.findById(id);
    }

    public Optional<Customer> getCustomerByUserId(Long userId) {
        return customerRepository.findByUserId(userId);
    }

    @Transactional
    public Customer updateCustomer(Long id, Customer updatedCustomer) {
        Customer customer = customerRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Customer not found"));
        
        customer.setName(updatedCustomer.getName());
        customer.setAddress(updatedCustomer.getAddress());
        customer.setContactNumber(updatedCustomer.getContactNumber());
        customer.setIdCopyUrl(updatedCustomer.getIdCopyUrl());
        
        return customerRepository.save(customer);
    }
}

