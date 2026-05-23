package com.kirthanaa.ems.controller;

import com.kirthanaa.ems.dto.EmployeeRequest;
import com.kirthanaa.ems.entity.Employee;
import com.kirthanaa.ems.repository.EmployeeRepository;
import com.kirthanaa.ems.service.EmployeeService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/employees")
@RequiredArgsConstructor
public class EmployeeController {

    private final EmployeeService employeeService;
    private final EmployeeRepository employeeRepository;

    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping
    public String addEmployee(@RequestBody EmployeeRequest request){
        return employeeService.addEmployee(request);
    }

    @GetMapping
    public List<Employee> getAllEmployees(){
        return employeeService.getAllEmployees();
    }

    @GetMapping("/{id}")
    public Employee getEmployeeById(@PathVariable Long id){
        return employeeService.getEmployeeById(id);
    }

    @PutMapping("/{id}")
    public String updateEmployee(
            @PathVariable Long id,
            @RequestBody EmployeeRequest request
    ){
        return employeeService.updateEmployee(id,request);
    }

    @PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping("/{id}")
    public String deleteEmployee(@PathVariable Long id){
        return employeeService.deleteEmployee(id);
    }

    @GetMapping("/count")
    public long getEmployeeCount(){
        return employeeRepository.count();
    }

}
