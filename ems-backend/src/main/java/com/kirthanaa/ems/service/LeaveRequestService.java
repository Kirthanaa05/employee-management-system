package com.kirthanaa.ems.service;

import com.kirthanaa.ems.dto.LeaveRequestDto;
import com.kirthanaa.ems.entity.*;
import com.kirthanaa.ems.repository.EmployeeRepository;
import com.kirthanaa.ems.repository.LeaveRequestRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class LeaveRequestService {

    private final LeaveRequestRepository leaveRequestRepository;
    private final EmployeeRepository employeeRepository;

    public String applyLeave(LeaveRequestDto request) {

        Employee employee = employeeRepository.findById(request.getEmployeeId())
                .orElseThrow(() -> new RuntimeException("Employee not found"));

        LeaveRequest leaveRequest = LeaveRequest.builder()
                .startDate(request.getStartDate())
                .endDate(request.getEndDate())
                .reason(request.getReason())
                .status(LeaveStatus.PENDING)
                .employee(employee)
                .build();

        leaveRequestRepository.save(leaveRequest);

        return "Leave Applied Successfully";
    }

    public String updateLeaveStatus(Long leaveId, LeaveStatus status) {

        LeaveRequest leaveRequest = leaveRequestRepository.findById(leaveId)
                .orElseThrow(() -> new RuntimeException("Leave request not found"));

        leaveRequest.setStatus(status);

        leaveRequestRepository.save(leaveRequest);

        return "Leave Status Updated Successfully";
    }

    public List<LeaveRequest> getEmployeeLeaves(Long employeeId) {

        return leaveRequestRepository.findByEmployeeId(employeeId);
    }
}