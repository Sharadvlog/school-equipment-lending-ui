
import React, { useState } from "react";
import {
  Box,
  Typography,
  Button,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TableContainer,
  Paper
} from "@mui/material";
import { useAuth } from "../context/AuthContext";
import { useEquipment } from "../context/EquipmentContext";
import EquipmentDialog from "../components/EquipmentDialog";

export default function EquipmentManagementPage() {
  const { equipment, addItem, editItem, deleteItem } = useEquipment();
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    name: "",
    category: "",
    qty: "",
    condition: "",
  });

  const isAdmin = user?.role === "Admin";

  const handleOpen = (item = null) => {
    if (item) {
      setEditing(item);
      setForm({
        name: item.name,
        category: item.category,
        qty: item.qty,
        condition: item.condition,
      });
    } else {
      setEditing(null);
      setForm({ name: "", category: "", qty: "", condition: "" });
    }
    setOpen(true);
  };

  const handleSave = () => {
    if (editing) {
      editItem(editing.id, form);
    } else {
      addItem(form);
    }
    setOpen(false);
  };

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h5" gutterBottom>
        Equipment Management
      </Typography>

      {isAdmin && (
        <Button variant="contained" sx={{ mb: 2 }} onClick={() => handleOpen()}>
          Add New Item
        </Button>
      )}

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Category</TableCell>
              <TableCell>Quantity</TableCell>
              <TableCell>Available</TableCell>
              <TableCell>Condition</TableCell>
              {isAdmin && <TableCell>Actions</TableCell>}
            </TableRow>
          </TableHead>

          <TableBody>
            {equipment.length === 0 && (
              <TableRow>
                <TableCell colSpan={7} align="center">
                  No items available.
                </TableCell>
              </TableRow>
            )}
            {equipment.map((item) => (
              <TableRow key={item.id}>
                <TableCell>{item.id}</TableCell>
                <TableCell>{item.name}</TableCell>
                <TableCell>{item.category}</TableCell>
                <TableCell>{item.qty}</TableCell>
                <TableCell>{item.available}</TableCell>
                <TableCell>{item.condition}</TableCell>
                {isAdmin && (
                  <TableCell>
                    <Button
                      size="small"
                      variant="outlined"
                      sx={{ mr: 1 }}
                      onClick={() => handleOpen(item)}
                    >
                      Edit
                    </Button>
                    <Button
                      size="small"
                      color="error"
                      variant="outlined"
                      onClick={() => deleteItem(item.id)}
                    >
                      Delete
                    </Button>
                  </TableCell>
                )}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Add/Edit Dialog */}
      <EquipmentDialog
        open={open}
        onClose={() => setOpen(false)}
        onSave={handleSave}
        editing={true}
        form={form}
        setForm={setForm}
      />
    </Box>
  );
}
