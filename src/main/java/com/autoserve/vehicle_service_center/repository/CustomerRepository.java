package com.autoserve.vehicle_service_center.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.autoserve.vehicle_service_center.entity.Customer;

public interface CustomerRepository extends JpaRepository<Customer, Integer> {
}