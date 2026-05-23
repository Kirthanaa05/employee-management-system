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
    applyLeave,
    getLeavesByEmployee,
    updateLeaveStatus
} from "../services/leaveService";

function LeavesPage() {

    const role = localStorage.getItem("role");

    const [leaves, setLeaves] = useState([]);

    const [formData, setFormData] = useState({
        employeeId: "",
        startDate: "",
        endDate: "",
        reason: "",
    });

    const fetchLeaves = async () => {

        if (!formData.employeeId) return;

        try {

            const data =
                await getLeavesByEmployee(
                    formData.employeeId
                );

            setLeaves(data);

        } catch (error) {

            console.error(error);
        }
    };

    useEffect(() => {

        fetchLeaves();

    }, [formData.employeeId]);

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleApplyLeave = async () => {

        try {

            await applyLeave(formData);

            alert("Leave Applied Successfully");

            setFormData({
                employeeId: "",
                startDate: "",
                endDate: "",
                reason: "",
            });

            fetchLeaves();

        } catch (error) {

            console.error(error);

            alert("Failed to apply leave");
        }
    };

    const handleUpdateStatus = async (
        leaveId,
        status
    ) => {

        try {

            await updateLeaveStatus(
                leaveId,
                status
            );

            alert("Leave Status Updated");

            fetchLeaves();

        } catch (error) {

            console.error(error);

            alert("Failed to update status");
        }
    };

    return (

        <DashboardLayout>

            <Typography
                variant="h4"
                fontWeight="bold"
                gutterBottom
            >
                Leave Requests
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

                    <Grid item xs={12} md={3}>

                        <TextField
                            fullWidth
                            label="Employee ID"
                            name="employeeId"
                            value={formData.employeeId}
                            onChange={handleChange}
                        />

                    </Grid>

                    <Grid item xs={12} md={3}>

                        <TextField
                            fullWidth
                            type="date"
                            helperText="Start Date"
                            name="startDate"
                            value={formData.startDate}
                            onChange={handleChange}
                        />

                    </Grid>

                    <Grid item xs={12} md={3}>

                        <TextField
                            fullWidth
                            type="date"
                            helperText="End Date"
                            name="endDate"
                            value={formData.endDate}
                            onChange={handleChange}
                        />

                    </Grid>

                    <Grid item xs={12} md={3}>

                        <TextField
                            fullWidth
                            label="Reason"
                            name="reason"
                            value={formData.reason}
                            onChange={handleChange}
                        />

                    </Grid>

                    <Grid item xs={12}>

                        <Box
                            sx={{
                                display: "flex",
                                justifyContent: "center",
                                marginTop: 2,
                            }}
                        >

                            <Button
                                variant="contained"
                                onClick={handleApplyLeave}
                                sx={{
                                    borderRadius: 2,
                                    paddingX: 5,
                                    paddingY: 1,
                                }}
                            >
                                Apply Leave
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
                                <b>Start Date</b>
                            </TableCell>

                            <TableCell>
                                <b>End Date</b>
                            </TableCell>

                            <TableCell>
                                <b>Reason</b>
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

                        {leaves.map((leave) => (

                            <TableRow
                                key={leave.id}
                                hover
                            >

                                <TableCell>
                                    {leave.employee?.name}
                                </TableCell>

                                <TableCell>
                                    {leave.startDate}
                                </TableCell>

                                <TableCell>
                                    {leave.endDate}
                                </TableCell>

                                <TableCell>
                                    {leave.reason}
                                </TableCell>

                                <TableCell>
                                    {leave.status}
                                </TableCell>

                                <TableCell>

                                    {role === "ADMIN" &&
                                        leave.status === "PENDING" && (

                                            <>

                                                <Button
                                                    size="small"
                                                    color="success"
                                                    variant="contained"
                                                    sx={{
                                                        marginRight: 1,
                                                        borderRadius: 2,
                                                    }}
                                                    onClick={() =>
                                                        handleUpdateStatus(
                                                            leave.id,
                                                            "APPROVED"
                                                        )
                                                    }
                                                >
                                                    Approve
                                                </Button>

                                                <Button
                                                    size="small"
                                                    color="error"
                                                    variant="outlined"
                                                    sx={{
                                                        borderRadius: 2,
                                                    }}
                                                    onClick={() =>
                                                        handleUpdateStatus(
                                                            leave.id,
                                                            "REJECTED"
                                                        )
                                                    }
                                                >
                                                    Reject
                                                </Button>

                                            </>

                                        )}

                                    {role === "EMPLOYEE" && (

                                        <Typography
                                            color="text.secondary"
                                        >
                                            Waiting for approval
                                        </Typography>

                                    )}

                                    {leave.status === "APPROVED" && (

                                        <Typography
                                            color="success.main"
                                            fontWeight="bold"
                                        >
                                            Approved
                                        </Typography>

                                    )}

                                    {leave.status === "REJECTED" && (

                                        <Typography
                                            color="error.main"
                                            fontWeight="bold"
                                        >
                                            Rejected
                                        </Typography>

                                    )}

                                </TableCell>

                            </TableRow>

                        ))}

                    </TableBody>

                </Table>

            </TableContainer>

        </DashboardLayout>
    );
}

export default LeavesPage;