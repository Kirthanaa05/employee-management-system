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
    createTask,
    getTasks,
    updateTaskStatus
} from "../services/taskService";

function TasksPage() {

    const [tasks, setTasks] = useState([]);

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        priority: "",
        dueDate: "",
        employeeId: "",
    });

    const fetchTasks = async () => {

        try {

            const data = await getTasks();

            setTasks(data);

        } catch (error) {

            console.error(error);
        }
    };

    useEffect(() => {

        fetchTasks();

    }, []);

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleAddTask = async () => {

        try {

            await createTask(formData);

            alert("Task Added Successfully");

            setFormData({
                title: "",
                description: "",
                priority: "",
                dueDate: "",
                employeeId: "",
            });

            fetchTasks();

        } catch (error) {

            console.error(error);

            alert("Failed to add task");
        }
    };

    const handleStatusUpdate = async (
        taskId,
        status
    ) => {

        try {

            await updateTaskStatus(
                taskId,
                status
            );

            alert("Task Status Updated");

            fetchTasks();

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
                Tasks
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
                            label="Title"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                        />

                    </Grid>

                    <Grid item xs={12} md={3}>

                        <TextField
                            fullWidth
                            label="Description"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                        />

                    </Grid>

                    <Grid item xs={12} md={2}>

                        <TextField
                            fullWidth
                            label="Priority"
                            name="priority"
                            value={formData.priority}
                            onChange={handleChange}
                        />

                    </Grid>

                    <Grid item xs={12} md={3}>

                        <TextField
                            fullWidth
                            type="date"
                            helperText="Due Date"
                            name="dueDate"
                            value={formData.dueDate}
                            onChange={handleChange}
                            InputLabelProps={{
                                shrink: true,
                            }}
                        />

                    </Grid>

                    <Grid item xs={12} md={2}>

                        <TextField
                            fullWidth
                            label="Employee ID"
                            name="employeeId"
                            value={formData.employeeId}
                            onChange={handleChange}
                        />

                    </Grid>

                    <Grid item xs={12}>

                        <Box
                            sx={{
                                display: "flex",
                                justifyContent: "center",
                                marginTop: 1,
                            }}
                        >

                            <Button
                                variant="contained"
                                onClick={handleAddTask}
                                sx={{
                                    borderRadius: 2,
                                    paddingX: 5,
                                    paddingY: 1,
                                }}
                            >
                                Add Task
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
                                <b>ID</b>
                            </TableCell>

                            <TableCell>
                                <b>Title</b>
                            </TableCell>

                            <TableCell>
                                <b>Description</b>
                            </TableCell>

                            <TableCell>
                                <b>Priority</b>
                            </TableCell>

                            <TableCell>
                                <b>Due Date</b>
                            </TableCell>

                            <TableCell>
                                <b>Status</b>
                            </TableCell>

                            <TableCell>
                                <b>Employee</b>
                            </TableCell>

                            <TableCell>
                                <b>Action</b>
                            </TableCell>

                        </TableRow>

                    </TableHead>

                    <TableBody>

                        {tasks.map((task) => (

                            <TableRow
                                key={task.id}
                                hover
                            >

                                <TableCell>
                                    {task.id}
                                </TableCell>

                                <TableCell>
                                    {task.title}
                                </TableCell>

                                <TableCell>
                                    {task.description}
                                </TableCell>

                                <TableCell>
                                    {task.priority}
                                </TableCell>

                                <TableCell>
                                    {task.dueDate}
                                </TableCell>

                                <TableCell>
                                    {task.status}
                                </TableCell>

                                <TableCell>
                                    {task.employee?.name}
                                </TableCell>

                                <TableCell>

                                        {task.status === "PENDING" && (

                                            <Button
                                                size="small"
                                                variant="outlined"
                                                sx={{
                                                    borderRadius: 2,
                                                }}
                                                onClick={() =>
                                                    handleStatusUpdate(
                                                        task.id,
                                                        "IN_PROGRESS"
                                                    )
                                                }
                                            >
                                                Start
                                            </Button>

                                        )}

                                        {task.status === "IN_PROGRESS" && (

                                            <Button
                                                size="small"
                                                color="success"
                                                variant="contained"
                                                sx={{
                                                    borderRadius: 2,
                                                }}
                                                onClick={() =>
                                                    handleStatusUpdate(
                                                        task.id,
                                                        "COMPLETED"
                                                    )
                                                }
                                            >
                                                Complete
                                            </Button>

                                        )}

                                        {task.status === "COMPLETED" && (

                                            <Typography
                                                color="success.main"
                                                fontWeight="bold"
                                            >
                                                Completed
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

export default TasksPage;