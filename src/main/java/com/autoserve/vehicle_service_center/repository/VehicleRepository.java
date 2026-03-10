package com.autoserve.vehicle_service_center.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.autoserve.vehicle_service_center.entity.Vehicle;
import java.util.List;

public interface VehicleRepository extends JpaRepository<Vehicle, Integer> {
    List<Vehicle> findByCustomerId(int customerId);
}