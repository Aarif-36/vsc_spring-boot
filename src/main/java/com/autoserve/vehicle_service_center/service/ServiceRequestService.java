package com.autoserve.vehicle_service_center.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.autoserve.vehicle_service_center.entity.ServiceRequest;
import com.autoserve.vehicle_service_center.repository.ServiceRequestRepository;

import java.util.List;

@Service
public class ServiceRequestService {

    @Autowired
    private ServiceRequestRepository repo;

    public List<ServiceRequest> getAll()                    { return repo.findAll(); }
    public ServiceRequest save(ServiceRequest s)            { return repo.save(s); }
    public ServiceRequest getById(int id)                   { return repo.findById(id).orElse(null); }
    public void delete(int id)                              { repo.deleteById(id); }
    public List<ServiceRequest> getByStatus(String status)  { return repo.findByStatus(status); }
    public long count()                                     { return repo.count(); }
}