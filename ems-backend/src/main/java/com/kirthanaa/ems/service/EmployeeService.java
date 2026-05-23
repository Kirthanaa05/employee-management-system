package com.kirthanaa.ems.service;

import com.kirthanaa.ems.dto.EmployeeRequest;
import com.kirthanaa.ems.entity.Employee;
import com.kirthanaa.ems.repository.EmployeeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
@Service
@RequiredArgsConstructor
public class EmployeeService {
    private final EmployeeRepository employeeRepository;

    public String addEmployee(EmployeeRequest request){

        if(employeeRepository.existsByEmail(request.getEmail())){
            throw new RuntimeException("Employee email already exists");
        }
        Employee employee = Employee.builder()
                .name(request.getName())
                .email(request.getEmail())
                .department(request.getDepartment())
                .position(request.getPosition())
                .salary(request.getSalary())
                .build();

        employeeRepository.save(employee);

        return "Employee Added Successfully";
    }

    public List<Employee> getAllEmployees(){
        return employeeRepository.findAll();
    }

    public Employee getEmployeeById(Long id){
        return employeeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Employee not found"));
    }

    public String updateEmployee(Long id, EmployeeRequest request){
        Employee employee = employeeRepository.findById(id)
                .orElseThrow(()-> new RuntimeException("Employee not found"));

        employee.setName(request.getName());
        employee.setEmail(request.getEmail());
        employee.setDepartment(request.getDepartment());
        employee.setPosition(request.getPosition());
        employee.setSalary(request.getSalary());

        employeeRepository.save(employee);

        return "Emplouyee Updated Successfully";
    }

    public String deleteEmployee(Long id){
        Employee employee = employeeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Employee not found"));

        employeeRepository.delete(employee);

        return "Employee Deleted Successfully";
    }
}
