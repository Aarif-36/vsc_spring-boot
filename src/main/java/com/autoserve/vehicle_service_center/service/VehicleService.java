package com.autoserve.vehicle_service_center.service;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.autoserve.vehicle_service_center.entity.Vehicle;
import com.autoserve.vehicle_service_center.repository.VehicleRepository;

import java.util.List;

@Service
public class VehicleService {

    @Autowired
    private VehicleRepository repo;

    public List<Vehicle> getAll()              { return repo.findAll(); }
    public Vehicle save(Vehicle v)             { return repo.save(v); }
    public Vehicle getById(int id)             { return repo.findById(id).orElse(null); }
    public void delete(int id)                 { repo.deleteById(id); }
    public List<Vehicle> getByCustomer(int id) { return repo.findByCustomerId(id); }
    public long count()                        { return repo.count(); }
}