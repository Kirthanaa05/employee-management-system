import { useEffect, useState } from "react";

import {
    Grid,
    Paper,
    Typography
} from "@mui/material";

import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer
} from "recharts";

import DashboardLayout from "../layouts/DashboardLayout";

import {
    getEmployeeCount,
    getTaskCount,
    getAttendanceCount,
    getLeaveCount
} from "../services/dashboardService";

function DashboardPage() {

    const [employeeCount,
        setEmployeeCount] = useState(0);

    const [taskCount,
        setTaskCount] = useState(0);

    const [attendanceCount,
        setAttendanceCount] = useState(0);

    const [leaveCount,
        setLeaveCount] = useState(0);

    useEffect(() => {

        fetchDashboardData();

    }, []);

    const fetchDashboardData = async () => {

        try {

            const employees =
                await getEmployeeCount();

            const tasks =
                await getTaskCount();

            const attendance =
                await getAttendanceCount();

            const leaves =
                await getLeaveCount();

            setEmployeeCount(employees);

            setTaskCount(tasks);

            setAttendanceCount(attendance);

            setLeaveCount(leaves);

        } catch (error) {

            console.error(error);
        }
    };

    const chartData = [
        {
            name: "Employees",
            count: employeeCount,
        },
        {
            name: "Tasks",
            count: taskCount,
        },
        {
            name: "Attendance",
            count: attendanceCount,
        },
        {
            name: "Leaves",
            count: leaveCount,
        },
    ];

    return (

        <DashboardLayout>

            <Typography
                variant="h4"
                fontWeight="bold"
                gutterBottom
            >
                Dashboard
            </Typography>

            <Grid
                container
                spacing={3}
                sx={{
                    marginBottom: 4,
                }}
            >

                <Grid item xs={12} md={3}>

                    <Paper
                        elevation={4}
                        sx={{
                            padding: 3,
                            borderRadius: 4,
                            background:
                                "linear-gradient(135deg,#42a5f5,#1e88e5)",
                            color: "white",
                        }}
                    >

                        <Typography variant="h5">
                            Employees
                        </Typography>

                        <Typography
                            variant="h2"
                            fontWeight="bold"
                        >
                            {employeeCount}
                        </Typography>

                    </Paper>

                </Grid>

                <Grid item xs={12} md={3}>

                    <Paper
                        elevation={4}
                        sx={{
                            padding: 3,
                            borderRadius: 4,
                            background:
                                "linear-gradient(135deg,#66bb6a,#43a047)",
                            color: "white",
                        }}
                    >

                        <Typography variant="h5">
                            Tasks
                        </Typography>

                        <Typography
                            variant="h2"
                            fontWeight="bold"
                        >
                            {taskCount}
                        </Typography>

                    </Paper>

                </Grid>

                <Grid item xs={12} md={3}>

                    <Paper
                        elevation={4}
                        sx={{
                            padding: 3,
                            borderRadius: 4,
                            background:
                                "linear-gradient(135deg,#ffa726,#fb8c00)",
                            color: "white",
                        }}
                    >

                        <Typography variant="h5">
                            Attendance
                        </Typography>

                        <Typography
                            variant="h2"
                            fontWeight="bold"
                        >
                            {attendanceCount}
                        </Typography>

                    </Paper>

                </Grid>

                <Grid item xs={12} md={3}>

                    <Paper
                        elevation={4}
                        sx={{
                            padding: 3,
                            borderRadius: 4,
                            background:
                                "linear-gradient(135deg,#ef5350,#e53935)",
                            color: "white",
                        }}
                    >

                        <Typography variant="h5">
                            Leaves
                        </Typography>

                        <Typography
                            variant="h2"
                            fontWeight="bold"
                        >
                            {leaveCount}
                        </Typography>

                    </Paper>

                </Grid>

            </Grid>

            <Paper
                elevation={4}
                sx={{
                    padding: 4,
                    borderRadius: 4,
                }}
            >

                <Typography
                    variant="h5"
                    gutterBottom
                >
                    Workforce Analytics
                </Typography>

                <ResponsiveContainer
                    width="100%"
                    height={400}
                >

                    <BarChart data={chartData}>

                        <XAxis dataKey="name" />

                        <YAxis />

                        <Tooltip />

                        <Bar
                            dataKey="count"
                            radius={[10, 10, 0, 0]}
                        />

                    </BarChart>

                </ResponsiveContainer>

            </Paper>

        </DashboardLayout>
    );
}

export default DashboardPage;