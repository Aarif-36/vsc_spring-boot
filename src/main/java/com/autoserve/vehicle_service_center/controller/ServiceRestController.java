package com.autoserve.vehicle_service_center.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.autoserve.vehicle_service_center.entity.ServiceRequest;
import com.autoserve.vehicle_service_center.service.ServiceRequestService;
import com.autoserve.vehicle_service_center.service.VehicleService;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/services")
@CrossOrigin(origins = "http://localhost:3000")
public class ServiceRestController {

    @Autowired private ServiceRequestService service;
    @Autowired private VehicleService vehicleService;

    @GetMapping
    public List<ServiceRequest> getAll() { return service.getAll(); }

    @GetMapping("/{id}")
    public ResponseEntity<ServiceRequest> getById(@PathVariable int id) {
        ServiceRequest sr = service.getById(id);
        return sr != null ? ResponseEntity.ok(sr) : ResponseEntity.notFound().build();
    }

    @PostMapping
    public ResponseEntity<ServiceRequest> create(@RequestBody ServiceRequest sr) {
        
        // React sends: { vehicle: { id: X }, serviceType, description, bookingDate, status }
        if (sr.getVehicle() != null && sr.getVehicle().getId() != 0) {
            sr.setVehicle(vehicleService.getById(sr.getVehicle().getId()));
        }
        if (sr.getBookingDate() == null) sr.setBookingDate(LocalDate.now());
        if (sr.getStatus() == null)      sr.setStatus("Pending");
        return ResponseEntity.status(201).body(service.save(sr));
    }

    // PUT /api/services/{id}/status  → update status only
    @PutMapping("/{id}/status")
    public ResponseEntity<ServiceRequest> updateStatus(@PathVariable int id,
                                                        @RequestBody Map<String, String> body) {
        ServiceRequest sr = service.getById(id);
        if (sr == null) return ResponseEntity.notFound().build();
        sr.setStatus(body.get("status"));
        return ResponseEntity.ok(service.save(sr));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> delete(@PathVariable int id) {
        service.delete(id);
        return ResponseEntity.ok("Deleted");
    }
}
