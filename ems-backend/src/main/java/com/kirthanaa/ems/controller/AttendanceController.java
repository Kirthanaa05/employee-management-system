package com.kirthanaa.ems.controller;

import com.kirthanaa.ems.dto.AttendanceRequest;
import com.kirthanaa.ems.entity.Attendance;
import com.kirthanaa.ems.repository.AttendanceRepository;
import com.kirthanaa.ems.service.AttendanceService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/attendance")
@RequiredArgsConstructor
public class AttendanceController {
    private final AttendanceService attendanceService;
    private final AttendanceRepository attendanceRepository;

    @PreAuthorize("hasAnyRole('ADMIN','EMPLOYEE')")
    @PostMapping("/check-in")
    public String checkIn(@RequestBody AttendanceRequest request){
        return attendanceService.checkIn(request);
    }

    @PreAuthorize("hasAnyRole('ADMIN','EMPLOYEE')")
    @PutMapping("/check-out/{attendanceId}")
    public String checkOut(@PathVariable Long attendanceId){
        return attendanceService.checkOut(attendanceId);
    }

    @GetMapping("/employee/{employeeId}")
    public List<Attendance> getEmployeeAttendance(
            @PathVariable Long employeeId
    ){
        return attendanceService.getEmployeeAttendance(employeeId);
    }

    @GetMapping("/count")
    public long getAttendanceCount() {
        return attendanceRepository.count();
    }
}
