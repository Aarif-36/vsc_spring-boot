package com.autoserve.vehicle_service_center.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.autoserve.vehicle_service_center.entity.Customer;
import com.autoserve.vehicle_service_center.repository.CustomerRepository;

import java.util.List;

@Service
public class CustomerService {

    @Autowired
    private CustomerRepository repo;

    public List<Customer> getAll()            { return repo.findAll(); }
    public Customer save(Customer c)          { return repo.save(c); }
    public Customer getById(int id)           { return repo.findById(id).orElse(null); }
    public void delete(int id)                { repo.deleteById(id); }
    public long count()                       { return repo.count(); }
}