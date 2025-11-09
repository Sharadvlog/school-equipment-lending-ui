import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Typography,
} from "@mui/material";
import { useRequests } from "../context/RequestsContext";

export default function RequestDialog({ open, item, onClose }) {
  const { addRequest } = useRequests();

  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const handleConfirm = () => {
    if (!fromDate || !toDate) {
      alert("Please select both From and To dates.");
      return;
    }

    addRequest(item, fromDate, toDate); 
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Request Equipment</DialogTitle>
      <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 1 }}>
        <Typography>
          You are requesting <b>{item?.name}</b>. Please select borrowing dates.
        </Typography>

        <TextField
          label="From"
          type="date"
          InputLabelProps={{ shrink: true }}
          value={fromDate}
          onChange={(e) => setFromDate(e.target.value)}
        />

        <TextField
          label="To"
          type="date"
          InputLabelProps={{ shrink: true }}
          value={toDate}
          onChange={(e) => setToDate(e.target.value)}
        />
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={handleConfirm}>
          Confirm
        </Button>
      </DialogActions>
    </Dialog>
  );
}
