package com.autoserve.vehicle_service_center.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.autoserve.vehicle_service_center.entity.Vehicle;
import com.autoserve.vehicle_service_center.service.CustomerService;
import com.autoserve.vehicle_service_center.service.VehicleService;

import java.util.List;

@RestController
@RequestMapping("/api/vehicles")
@CrossOrigin(origins = "http://localhost:3000")
public class VehicleRestController {

    @Autowired private VehicleService vehicleService;
    @Autowired private CustomerService customerService;

    @GetMapping
    public List<Vehicle> getAll() { return vehicleService.getAll(); }

    @GetMapping("/{id}")
    public ResponseEntity<Vehicle> getById(@PathVariable int id) {
        Vehicle v = vehicleService.getById(id);
        return v != null ? ResponseEntity.ok(v) : ResponseEntity.notFound().build();
    }

    @PostMapping
    public ResponseEntity<Vehicle> create(@RequestBody Vehicle vehicle) {
        
        // React sends: { vehicleNumber, brand, model, type, customer: { id: X } }
        if (vehicle.getCustomer() != null && vehicle.getCustomer().getId() != 0) {
            vehicle.setCustomer(customerService.getById(vehicle.getCustomer().getId()));
        }
        return ResponseEntity.status(201).body(vehicleService.save(vehicle));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Vehicle> update(@PathVariable int id, @RequestBody Vehicle vehicle) {
        if (vehicleService.getById(id) == null) return ResponseEntity.notFound().build();
        vehicle.setId(id);
        if (vehicle.getCustomer() != null && vehicle.getCustomer().getId() != 0) {
            vehicle.setCustomer(customerService.getById(vehicle.getCustomer().getId()));
        }
        return ResponseEntity.ok(vehicleService.save(vehicle));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> delete(@PathVariable int id) {
        vehicleService.delete(id);
        return ResponseEntity.ok("Deleted");
    }
}
