import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Button, TextField, MenuItem, Box, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("Student");
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = () => {
    signup(email, password, role);
    navigate("/login");
  };

  const handleLogin = () => {
    navigate("/login");
  };

  return (
    <Box sx={{ maxWidth: 400, mx: "auto", mt: 10 }}>
      <Typography variant="h5" gutterBottom>Signup</Typography>
      <TextField fullWidth label="Email" margin="normal" value={email} onChange={e => setEmail(e.target.value)} />
      <TextField fullWidth label="Password" margin="normal" type="password" value={password} onChange={e => setPassword(e.target.value)} />
      <TextField select fullWidth label="Role" margin="normal" value={role} onChange={e => setRole(e.target.value)}>
        <MenuItem value="Student">Student</MenuItem>
        <MenuItem value="Staff">Staff</MenuItem>
        <MenuItem value="Admin">Admin</MenuItem>
      </TextField>
      <Button fullWidth variant="contained" sx={{ mt: 2 }} onClick={handleSubmit}>SignUp</Button>
      <Button fullWidth variant="contained" sx={{ mt: 2 }} onClick={handleLogin}>Login</Button>
    </Box>
  );
}
