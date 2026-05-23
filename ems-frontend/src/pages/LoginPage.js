import { useState } from "react";

import {
    Button,
    Container,
    FormControlLabel,
    Paper,
    Radio,
    RadioGroup,
    TextField,
    Typography
} from "@mui/material";

import { loginUser } from "../services/authService";

import { useNavigate } from "react-router-dom";

function LoginPage() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const [selectedRole, setSelectedRole] =
        useState("EMPLOYEE");

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleLogin = async (e) => {

        e.preventDefault();

        try {

            const response =
                await loginUser(formData);

            // ROLE VALIDATION

            if (response.role !== selectedRole) {

                alert(
                    `This account is not registered as ${selectedRole}`
                );

                return;
            }

            localStorage.setItem(
                "token",
                response.token
            );

            localStorage.setItem(
                "role",
                response.role
            );

            alert("Login Successful");

            navigate("/dashboard");

        } catch (error) {

            console.error(error);

            alert(
                error.response?.data ||
                "Login Failed"
            );
        }
    };

    return (

        <Container maxWidth="sm">

            <Paper
                elevation={4}
                sx={{
                    padding: 10,
                    marginTop: 10,
                    borderRadius: 4,
                }}
            >

                <Typography
                    variant="h4"
                    fontWeight="bold"
                    gutterBottom
                >
                    Employee Management System
                </Typography>

                <Typography
                    variant="body1"
                    sx={{ marginBottom: 2 }}
                >
                    Login as:
                </Typography>

                <RadioGroup
                    row
                    value={selectedRole}
                    onChange={(e) =>
                        setSelectedRole(e.target.value)
                    }
                >

                    <FormControlLabel
                        value="ADMIN"
                        control={<Radio />}
                        label="Admin"
                    />

                    <FormControlLabel
                        value="EMPLOYEE"
                        control={<Radio />}
                        label="Employee"
                    />

                </RadioGroup>

                <form onSubmit={handleLogin}>

                    <TextField
                        fullWidth
                        margin="normal"
                        label="Email"
                        name="email"
                        onChange={handleChange}
                    />

                    <TextField
                        fullWidth
                        margin="normal"
                        label="Password"
                        type="password"
                        name="password"
                        onChange={handleChange}
                    />

                    <Button
                        fullWidth
                        variant="contained"
                        type="submit"
                        sx={{
                            marginTop: 2,
                            borderRadius: 2,
                        }}
                    >
                        Login
                    </Button>

                </form>

            </Paper>

        </Container>
    );
}

export default LoginPage;