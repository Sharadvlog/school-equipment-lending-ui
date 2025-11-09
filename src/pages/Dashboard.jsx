import React, { useState } from "react";
import {
  Grid, TextField, MenuItem, Typography, Box, Button, Tabs, Tab
} from "@mui/material";
import { useEquipment } from "../context/EquipmentContext";
import { useAuth } from "../context/AuthContext";
import ItemCard from "../components/ItemCard";
import RequestDialog from "../components/RequestDialog";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const { equipment } = useEquipment();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [selectedItem, setSelectedItem] = useState(null);
  const [tab, setTab] = useState(0);

  const filtered = equipment.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase()) &&
    (category === "" || item.category === category)
  );


  const isStudent = user?.role === "Student";
  const isStaff = user?.role === "Staff";
  const isAdmin = user?.role === "Admin";

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h5" gutterBottom>Dashboard</Typography>

      {}
      {isAdmin && (
        <Box sx={{ mb: 3, display: "flex", gap: 2 }}>
          <Button variant="contained" onClick={() => navigate("/admin")}>Manage Equipment</Button>
          <Button variant="outlined" onClick={() => navigate("/requests")}>View All Requests</Button>
        </Box>
      )}
      {isStaff && (
        <Box sx={{ mb: 3 }}>
          <Button variant="contained" onClick={() => navigate("/requests")}>Approve/Return Requests</Button>
        </Box>
      )}
      {isStudent && (
        <Box sx={{ mb: 3 }}>
          <Button variant="outlined" onClick={() => navigate("/requests")}>My Requests</Button>
        </Box>
      )}

      {}
      <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ mb: 2 }}>
        <Tab label="Available Equipment" />
        {isAdmin && <Tab label="All Equipment" />}
      </Tabs>

      {}
      <Box sx={{ display: "flex", gap: 2, mb: 3 }}>
        <TextField
          label="Search Equipment"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <TextField
          select
          label="Category"
          value={category}
          onChange={e => setCategory(e.target.value)}
          sx={{ width: 200 }}
        >
          <MenuItem value="">All</MenuItem>
          {[...new Set(equipment.map(i => i.category))].map(cat => (
            <MenuItem key={cat} value={cat}>{cat}</MenuItem>
          ))}
        </TextField>
      </Box>

      {}
      <Grid container spacing={2}>
        {filtered
          .filter(item => (tab === 0 ? item.available > 0 : true))
          .map(item => (
            <Grid item xs={12} sm={6} md={4} key={item.id}>
              <ItemCard
                item={item}
                onRequest={() => setSelectedItem(item)}
                canRequest={["Student", "Staff"].includes(user?.role)}  
                canEdit={user?.role === "Admin"}                       
              />

            </Grid>
          ))}
      </Grid>

      {}
      {selectedItem && isStudent && (
        <RequestDialog
          open={!!selectedItem}
          item={selectedItem}
          onClose={() => setSelectedItem(null)}
        />
      )}
    </Box>
  );
}
