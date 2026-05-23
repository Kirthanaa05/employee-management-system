package com.kirthanaa.ems.service;

import com.kirthanaa.ems.dto.AttendanceRequest;
import com.kirthanaa.ems.entity.Attendance;
import com.kirthanaa.ems.entity.AttendanceStatus;
import com.kirthanaa.ems.entity.Employee;

import com.kirthanaa.ems.repository.AttendanceRepository;
import com.kirthanaa.ems.repository.EmployeeRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class AttendanceService {

    private final AttendanceRepository
            attendanceRepository;

    private final EmployeeRepository
            employeeRepository;

    // CHECK IN

    public String checkIn(
            AttendanceRequest request
    ) {

        Employee employee =

                employeeRepository
                        .findById(
                                request.getEmployeeId()
                        )

                        .orElseThrow(() ->

                                new RuntimeException(
                                        "Employee not found"
                                )
                        );

        // PREVENT MULTIPLE CHECK-INS

        boolean alreadyCheckedIn =

                attendanceRepository
                        .findByEmployeeIdAndDate(

                                employee.getId(),

                                LocalDate.now()
                        )

                        .isPresent();

        if (alreadyCheckedIn) {

            throw new RuntimeException(
                    "Already checked in today"
            );
        }

        Attendance attendance =

                Attendance.builder()

                        .date(LocalDate.now())

                        .checkInTime(LocalTime.now())

                        .status(
                                AttendanceStatus.PRESENT
                        )

                        .employee(employee)

                        .build();

        attendanceRepository.save(
                attendance
        );

        return "Check-in Successful";
    }

    // CHECK OUT

    public String checkOut(
            Long attendanceId
    ) {

        Attendance attendance =

                attendanceRepository
                        .findById(attendanceId)

                        .orElseThrow(() ->

                                new RuntimeException(
                                        "Attendance not found"
                                )
                        );

        attendance.setCheckOutTime(
                LocalTime.now()
        );

        attendanceRepository.save(
                attendance
        );

        return "Check-out Successful";
    }

    // GET EMPLOYEE ATTENDANCE

    public List<Attendance>
    getEmployeeAttendance(
            Long employeeId
    ) {

        return attendanceRepository
                .findByEmployeeId(
                        employeeId
                );
    }
}