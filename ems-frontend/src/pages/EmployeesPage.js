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
    addEmployee,
    deleteEmployee,
    getEmployees
} from "../services/employeeService";

function EmployeesPage() {

    const [employees, setEmployees] = useState([]);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        department: "",
        position: "",
        salary: "",
    });

    const fetchEmployees = async () => {

        try {

            const data =
                await getEmployees();

            setEmployees(data);

        } catch (error) {

            console.error(error);
        }
    };

    useEffect(() => {

        fetchEmployees();

    }, []);

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleAddEmployee = async () => {

        try {

            await addEmployee(formData);

            alert("Employee Added");

            setFormData({
                name: "",
                email: "",
                department: "",
                position: "",
                salary: "",
            });

            fetchEmployees();

        } catch (error) {

            console.error(error);

            alert("Failed to add employee");
        }
    };

    const handleDeleteEmployee = async (id) => {

        try {

            await deleteEmployee(id);

            alert("Employee Deleted");

            fetchEmployees();

        } catch (error) {

            console.error(error);

            alert("Failed to delete employee");
        }
    };

    return (

        <DashboardLayout>

            <Typography
                variant="h4"
                fontWeight="bold"
                gutterBottom
            >
                Employees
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
                            label="Name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                        />

                    </Grid>

                    <Grid item xs={12} md={3}>

                        <TextField
                            fullWidth
                            label="Email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                        />

                    </Grid>

                    <Grid item xs={12} md={2}>

                        <TextField
                            fullWidth
                            label="Department"
                            name="department"
                            value={formData.department}
                            onChange={handleChange}
                        />

                    </Grid>

                    <Grid item xs={12} md={2}>

                        <TextField
                            fullWidth
                            label="Position"
                            name="position"
                            value={formData.position}
                            onChange={handleChange}
                        />

                    </Grid>

                    <Grid item xs={12} md={2}>

                        <TextField
                            fullWidth
                            label="Salary"
                            name="salary"
                            value={formData.salary}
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
                                onClick={handleAddEmployee}
                                sx={{
                                    borderRadius: 2,
                                    paddingX: 5,
                                    paddingY: 1,
                                }}
                            >
                                Add Employee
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
                                <b>Name</b>
                            </TableCell>

                            <TableCell>
                                <b>Email</b>
                            </TableCell>

                            <TableCell>
                                <b>Department</b>
                            </TableCell>

                            <TableCell>
                                <b>Position</b>
                            </TableCell>

                            <TableCell>
                                <b>Salary</b>
                            </TableCell>

                            <TableCell>
                                <b>Action</b>
                            </TableCell>

                        </TableRow>

                    </TableHead>

                    <TableBody>

                        {employees.map((employee) => (

                            <TableRow
                                key={employee.id}
                                hover
                            >

                                <TableCell>
                                    {employee.id}
                                </TableCell>

                                <TableCell>
                                    {employee.name}
                                </TableCell>

                                <TableCell>
                                    {employee.email}
                                </TableCell>

                                <TableCell>
                                    {employee.department}
                                </TableCell>

                                <TableCell>
                                    {employee.position}
                                </TableCell>

                                <TableCell>
                                    {employee.salary}
                                </TableCell>

                                <TableCell>

                                    <Button
                                        color="error"
                                        onClick={() =>
                                            handleDeleteEmployee(
                                                employee.id
                                            )
                                        }
                                    >
                                        Delete
                                    </Button>

                                </TableCell>

                            </TableRow>

                        ))}

                    </TableBody>

                </Table>

            </TableContainer>

        </DashboardLayout>
    );
}

export default EmployeesPage;