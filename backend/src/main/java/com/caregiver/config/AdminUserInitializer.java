package com.caregiver.config;

import com.caregiver.common.enums.CaregiverStatus;
import com.caregiver.common.enums.UserRole;
import com.caregiver.common.enums.UserStatus;
import com.caregiver.caregivers.entity.Caregiver;
import com.caregiver.caregivers.repository.CaregiverRepository;
import com.caregiver.customers.entity.Customer;
import com.caregiver.customers.repository.CustomerRepository;
import com.caregiver.users.entity.User;
import com.caregiver.users.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.Arrays;

@Component
@RequiredArgsConstructor
@Slf4j
public class AdminUserInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final CaregiverRepository caregiverRepository;
    private final CustomerRepository customerRepository;

    @Override
    public void run(String... args) {
        // Create/Update Admin User
        createOrUpdateUser(
            "admin",
            "admin@caregiver.com",
            "admin123",
            UserRole.ADMIN,
            "Admin"
        );

        // Create/Update Customer User
        createOrUpdateUser(
            "customer",
            "customer@caregiver.com",
            "customer123",
            UserRole.CUSTOMER,
            "Customer"
        );

        // Create/Update Caregiver User
        User caregiverUser = createOrUpdateUser(
            "caregiver",
            "caregiver@caregiver.com",
            "caregiver123",
            UserRole.CAREGIVER,
            "Caregiver"
        );

        // Create/Update Caregiver Profile
        if (caregiverUser != null) {
            createOrUpdateCaregiverProfile(caregiverUser);
        }

        // Create/Update Customer Profile
        User customerUser = userRepository.findByEmail("customer@caregiver.com").orElse(null);
        if (customerUser != null) {
            createOrUpdateCustomerProfile(customerUser);
        }
    }

    private User createOrUpdateUser(String username, String email, String password, UserRole role, String roleName) {
        if (userRepository.findByEmail(email).isEmpty()) {
            // Create user
            User user = User.builder()
                    .username(username)
                    .email(email)
                    .passwordHash(passwordEncoder.encode(password))
                    .role(role)
                    .status(UserStatus.ACTIVE)
                    .build();
            
            user = userRepository.save(user);
            log.info("✅ {} user created successfully - Email: {}, Password: {}", roleName, email, password);
            return user;
        } else {
            // Update password if user exists (for development/testing)
            User user = userRepository.findByEmail(email).get();
            String newPasswordHash = passwordEncoder.encode(password);
            
            if (!user.getPasswordHash().equals(newPasswordHash)) {
                user.setPasswordHash(newPasswordHash);
                user = userRepository.save(user);
                log.info("✅ {} user password updated - Email: {}, Password: {}", roleName, email, password);
            } else {
                log.info("✅ {} user already exists - Email: {}", roleName, email);
            }
            return user;
        }
    }

    private void createOrUpdateCaregiverProfile(User user) {
        caregiverRepository.findByUserId(user.getId()).ifPresentOrElse(
            caregiver -> {
                log.info("✅ Caregiver profile already exists for user: {}", user.getEmail());
            },
            () -> {
                // Create caregiver profile with sample data
                Caregiver caregiver = Caregiver.builder()
                        .userId(user.getId())
                        .fullName("Sample Caregiver")
                        .age(30)
                        .gender("MALE")
                        .address("123 Main Street, Colombo")
                        .district("Colombo")
                        .postalCode("00100")
                        .contactNumber("+94 77 123 4567")
                        .maritalStatus("SINGLE")
                        .idType("NIC")
                        .idNumber("123456789V")
                        .qualificationSummary("Certified Caregiver with experience in elderly care")
                        .experienceYears(3)
                        .skills(Arrays.asList("Patient Care", "Medication Management", "First Aid"))
                        .languages(Arrays.asList("English", "Sinhala"))
                        .bankName("Commercial Bank")
                        .bankBranch("Colombo")
                        .accountName("Sample Caregiver")
                        .accountNumber("1234567890")
                        .status(CaregiverStatus.PENDING_REVIEW)
                        .build();
                
                caregiverRepository.save(caregiver);
                log.info("✅ Caregiver profile created successfully for user: {}", user.getEmail());
            }
        );
    }

    private void createOrUpdateCustomerProfile(User user) {
        customerRepository.findByUserId(user.getId()).ifPresentOrElse(
            customer -> {
                log.info("✅ Customer profile already exists for user: {}", user.getEmail());
            },
            () -> {
                // Create customer profile with sample data
                Customer customer = Customer.builder()
                        .userId(user.getId())
                        .name("Sample Customer")
                        .address("456 Customer Street, Colombo")
                        .contactNumber("+94 77 987 6543")
                        .email(user.getEmail())
                        .build();
                
                customerRepository.save(customer);
                log.info("✅ Customer profile created successfully for user: {}", user.getEmail());
            }
        );
    }
}

