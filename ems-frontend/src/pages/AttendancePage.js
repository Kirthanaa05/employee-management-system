import { useEffect, useState } from "react";

import {
    Box,
    Button,
    Grid,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TextField,
    Typography
} from "@mui/material";

import DashboardLayout from "../layouts/DashboardLayout";

import {
    checkIn,
    checkOut,
    getAttendanceByEmployee
} from "../services/attendanceService";

function AttendancePage() {

    const [employeeId, setEmployeeId] =
        useState("");

    const [attendanceList, setAttendanceList] =
        useState([]);

    const fetchAttendance = async () => {

        if (!employeeId) return;

        try {

            const data =
                await getAttendanceByEmployee(
                    employeeId
                );

            setAttendanceList(data);

        } catch (error) {

            console.error(error);
        }
    };

    useEffect(() => {

        fetchAttendance();

    }, [employeeId]);

    const handleCheckIn = async () => {

        try {

            await checkIn(employeeId);

            alert("Check In Successful");

            fetchAttendance();

        } catch (error) {

            console.error(error);

            alert(
                error.response?.data ||
                error.message ||
                "Check In Failed"
            );
        }
    };

    const handleCheckOut = async (
        attendanceId
    ) => {

        try {

            await checkOut(attendanceId);

            alert("Check Out Successful");

            fetchAttendance();

        } catch (error) {

            console.error(error);

            alert("Check Out Failed");
        }
    };

    return (

        <DashboardLayout>

            <Typography
                variant="h4"
                fontWeight="bold"
                gutterBottom
            >
                Attendance
            </Typography>

            <Paper
                elevation={4}
                sx={{
                    padding: 4,
                    borderRadius: 4,
                    marginBottom: 4,
                }}
            >

                <Grid
                    container
                    spacing={2}
                    alignItems="center"
                >

                    <Grid item xs={12} md={4}>

                        <TextField
                            fullWidth
                            label="Employee ID"
                            value={employeeId}
                            onChange={(e) =>
                                setEmployeeId(
                                    e.target.value
                                )
                            }
                        />

                    </Grid>

                    <Grid item xs={12}>

                        <Box
                            sx={{
                                display: "flex",
                                justifyContent:"center",
                                gap: 2,
                                marginTop: 1,
                            }}
                        >

                            <Button
                                color="success"
                                variant="contained"
                                onClick={handleCheckIn}
                                sx={{
                                    borderRadius: 2,
                                    paddingX: 4,
                                }}
                            >
                                Check In
                            </Button>

                        </Box>

                    </Grid>

                </Grid>

            </Paper>

            <TableContainer
                component={Paper}
                elevation={4}
                sx={{
                    borderRadius: 4,
                }}
            >

                <Table>

                    <TableHead>

                        <TableRow>

                            <TableCell>
                                <b>Employee</b>
                            </TableCell>

                            <TableCell>
                                <b>Date</b>
                            </TableCell>

                            <TableCell>
                                <b>Check In</b>
                            </TableCell>

                            <TableCell>
                                <b>Check Out</b>
                            </TableCell>

                            <TableCell>
                                <b>Status</b>
                            </TableCell>

                            <TableCell>
                                <b>Action</b>
                            </TableCell>

                        </TableRow>

                    </TableHead>

                    <TableBody>

                        {attendanceList.map(
                            (attendance) => (

                                <TableRow
                                    key={attendance.id}
                                    hover
                                >

                                    <TableCell>
                                        {
                                            attendance
                                                .employee
                                                ?.name
                                        }
                                    </TableCell>

                                    <TableCell>
                                        {
                                            attendance.date
                                        }
                                    </TableCell>

                                    <TableCell>
                                        {
                                            attendance.checkInTime
                                        }
                                    </TableCell>

                                    <TableCell>
                                        {
                                            attendance.checkOutTime ||
                                            "-"
                                        }
                                    </TableCell>

                                    <TableCell>
                                        {
                                            attendance.status
                                        }
                                    </TableCell>

                                    <TableCell>

                                        {!attendance.checkOutTime && (

                                            <Button
                                                variant="outlined"
                                                color="error"
                                                size="small"
                                                sx={{
                                                    borderRadius: 2,
                                                }}
                                                onClick={() =>
                                                    handleCheckOut(
                                                        attendance.id
                                                    )
                                                }
                                            >
                                                Check Out
                                            </Button>

                                        )}

                                        {attendance.checkOutTime && (

                                            <Typography
                                                color="success.main"
                                                fontWeight="bold"
                                            >
                                                Completed
                                            </Typography>

                                        )}

                                    </TableCell>

                                </TableRow>

                            )
                        )}

                    </TableBody>

                </Table>

            </TableContainer>

        </DashboardLayout>
    );
}

export default AttendancePage;