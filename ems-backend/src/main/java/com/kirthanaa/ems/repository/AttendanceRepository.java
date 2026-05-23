package com.kirthanaa.ems.repository;

import com.kirthanaa.ems.entity.Attendance;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface AttendanceRepository
        extends JpaRepository<Attendance, Long> {

    // GET ALL ATTENDANCE
    // OF PARTICULAR EMPLOYEE

    List<Attendance>
    findByEmployeeId(
            Long employeeId
    );

    // CHECK WHETHER EMPLOYEE
    // ALREADY CHECKED IN TODAY

    Optional<Attendance>
    findByEmployeeIdAndDate(

            Long employeeId,

            LocalDate date
    );
}