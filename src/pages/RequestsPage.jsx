import React from "react";
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Chip
} from "@mui/material";
import { useAuth } from "../context/AuthContext";
import { useRequests } from "../context/RequestsContext";

export default function RequestsPage() {
  const { user } = useAuth();
  const { myRequests, allRequests, updateStatus } = useRequests();

  const isStudent = ["Student", "Teacher"].includes(user?.role);
  const isStaffOrAdmin = ["Staff", "Admin"].includes(user?.role);
  const rows = isStudent ? myRequests : allRequests;
console.log("allRequests",allRequests);
console.log("myRequests",myRequests);
  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h5" gutterBottom>
        {isStudent ? "My Equipment Requests" : "All Equipment Requests"}
      </Typography>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Item</TableCell>
              <TableCell>Requester</TableCell>
              <TableCell>From</TableCell>
              <TableCell>To</TableCell>
              <TableCell>Status</TableCell>
              {isStaffOrAdmin && <TableCell>Actions</TableCell>}
            </TableRow>
          </TableHead>

          <TableBody>
            {rows.length === 0 && (
              <TableRow>
                <TableCell colSpan={7} align="center">
                  No requests yet.
                </TableCell>
              </TableRow>
            )}

            {rows.map((req) => (
              <TableRow key={req.id}>
                <TableCell>{req.id}</TableCell>
                <TableCell>{req.itemName}</TableCell>
                <TableCell>{req.requester}</TableCell>
                <TableCell>{req.from}</TableCell>
                <TableCell>{req.to}</TableCell>

                <TableCell>
                  <Chip
                    label={req.status}
                    color={
                      req.status === "Approved"
                        ? "success"
                        : req.status === "Rejected"
                        ? "error"
                        : req.status === "Returned"
                        ? "secondary"
                        : "info"
                    }
                    size="small"
                  />
                </TableCell>

                {isStaffOrAdmin && (
                  <TableCell>
                    {req.status === "Pending" && (
                      <>
                        <Button
                          size="small"
                          variant="contained"
                          sx={{ mr: 1 }}
                          onClick={() => updateStatus(req.id, "Approved")}
                        >
                          Approve
                        </Button>
                        <Button
                          size="small"
                          color="error"
                          variant="outlined"
                          onClick={() => updateStatus(req.id, "Rejected")}
                        >
                          Reject
                        </Button>
                      </>
                    )}

                    {req.status === "Approved" && (
                      <Button
                        size="small"
                        color="secondary"
                        variant="contained"
                        onClick={() => updateStatus(req.id, "Returned")}
                      >
                        Mark Returned
                      </Button>
                    )}
                  </TableCell>
                )}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}
