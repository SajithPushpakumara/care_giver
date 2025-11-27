package com.caregiver.packages.service;

import com.caregiver.packages.entity.Package;
import com.caregiver.packages.repository.PackageRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class PackageService {

    private final PackageRepository packageRepository;

    public List<Package> getAllPackages() {
        return packageRepository.findAll();
    }

    public List<Package> getActivePackages() {
        return packageRepository.findByActiveTrue();
    }

    public Optional<Package> getPackageById(Long id) {
        return packageRepository.findById(id);
    }

    @Transactional
    public Package createPackage(Package pkg) {
        return packageRepository.save(pkg);
    }

    @Transactional
    public Package updatePackage(Long id, Package updatedPackage) {
        Package pkg = packageRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Package not found"));
        
        pkg.setName(updatedPackage.getName());
        pkg.setCategory(updatedPackage.getCategory());
        pkg.setDurationType(updatedPackage.getDurationType());
        pkg.setBasePrice(updatedPackage.getBasePrice());
        pkg.setDescription(updatedPackage.getDescription());
        pkg.setActive(updatedPackage.getActive());
        
        return packageRepository.save(pkg);
    }

    @Transactional
    public void deletePackage(Long id) {
        packageRepository.deleteById(id);
    }
}

