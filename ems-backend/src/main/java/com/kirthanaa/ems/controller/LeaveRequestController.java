package com.kirthanaa.ems.controller;


import com.kirthanaa.ems.dto.LeaveRequestDto;
import com.kirthanaa.ems.entity.LeaveRequest;
import com.kirthanaa.ems.entity.LeaveStatus;
import com.kirthanaa.ems.repository.LeaveRequestRepository;
import com.kirthanaa.ems.service.LeaveRequestService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/leaves")
@RequiredArgsConstructor
public class LeaveRequestController {
    private final LeaveRequestService leaveRequestService;
    private final LeaveRequestRepository leaveRequestRepository;

    @PostMapping
    public String applyLeave(@RequestBody LeaveRequestDto request){
        return leaveRequestService.applyLeave(request);
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PutMapping("/{leaveId}/status")
    public String updateLeaveStatus(
            @PathVariable Long leaveId,
            @RequestParam LeaveStatus status
            ){
        return leaveRequestService.updateLeaveStatus(leaveId, status);
    }

    @GetMapping("/employee/{employeeId}")
    public List<LeaveRequest> getEmployeeLeaves(
            @PathVariable Long employeeId
    ){
        return leaveRequestService.getEmployeeLeaves(employeeId);
    }

    @GetMapping("/count")
    public long getLeaveCount() {
        return leaveRequestRepository.count();
    }
}
