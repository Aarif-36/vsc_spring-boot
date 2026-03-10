package com.autoserve.vehicle_service_center.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import com.autoserve.vehicle_service_center.entity.ServiceRequest;

public interface ServiceRequestRepository extends JpaRepository<ServiceRequest, Integer> {
    List<ServiceRequest> findByStatus(String status);
}
