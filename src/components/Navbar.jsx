import { AppBar, Toolbar, Button, Typography } from "@mui/material";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>Equipment Portal</Typography>
        {user ? (
          <>
            <Typography sx={{ mr: 2 }}>{user.role}</Typography>
            <Button color="inherit" onClick={() => navigate("/")}>Dashboard</Button>
            {user.role === "Admin" && <Button color="inherit" onClick={() => navigate("/manage-equipment")}>Equipment Management</Button>}
            
            <Button color="inherit" onClick={logout}>Logout</Button>
          </>
        ) : (<></>
        )}
      </Toolbar>
    </AppBar>
  );
}
