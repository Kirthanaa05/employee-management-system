package com.kirthanaa.ems.dto;

import lombok.Data;

@Data
public class EmployeeRequest {

    private String name;
    private String email;
    private String department;
    private String position;
    private Double salary;
}
