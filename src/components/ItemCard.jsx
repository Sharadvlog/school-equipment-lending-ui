
import React, { useState } from "react";
import {
  Card,
  CardContent,
  Typography,
  Button,
  Chip,
  Box,
  Tooltip,
} from "@mui/material";
import { useRequests } from "../context/RequestsContext";
import { useEquipment } from "../context/EquipmentContext";
import EquipmentDialog from "./EquipmentDialog";

export default function ItemCard({ item, onRequest, canRequest, canEdit }) {
  const { requests } = useRequests();
  const { editItem } = useEquipment();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    name: item.name,
    category: item.category,
    qty: item.qty,
    condition: item.condition,
  });

  const handleSave = () => {
    editItem(item.id, form);
    setOpen(false);
  };

  const hasActiveRequest = requests.some(
    (req) =>
      req.itemName === item.name &&
      (req.status === "Pending" || req.status === "Approved")
  );

  const requestDisabled = item.available <= 0 || hasActiveRequest;

  return (
    <Card
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        p: 1,
      }}
    >
      <CardContent
        sx={{
          flexGrow: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        {/* Equipment details */}
        <Box sx={{ mb: 2 }}>
          <Typography
            variant="h6"
            noWrap
            sx={{
              textOverflow: "ellipsis",
              overflow: "hidden",
              whiteSpace: "nowrap",
              fontWeight: 600,
              mb: 0.5,
            }}
          >
            {item.name}
          </Typography>

          <Typography variant="body2" color="text.secondary" noWrap>
            {item.category} — {item.condition}
          </Typography>

          <Typography sx={{ mt: 1 }} variant="body2">
            Available: {item.available}/{item.qty}
          </Typography>

          <Chip
            label={item.available > 0 ? "Available" : "Unavailable"}
            color={item.available > 0 ? "success" : "error"}
            size="small"
            sx={{ mt: 1 }}
          />
        </Box>

        {/* Action buttons */}
        <Box sx={{ mt: "auto", display: "flex", gap: 1, pt: 2 }}>
          {canRequest && (
            <Tooltip
              title={
                hasActiveRequest
                  ? "You already have an active request for this item"
                  : item.available <= 0
                  ? "Item currently unavailable"
                  : "Request this equipment"
              }
            >
              <span style={{ flexGrow: 1 }}>
                <Button
                  fullWidth
                  variant="contained"
                  size="small"
                  disabled={requestDisabled}
                  onClick={onRequest}
                >
                  {hasActiveRequest ? "Requested" : "Request"}
                </Button>
              </span>
            </Tooltip>
          )}

          {canEdit && (
            <Button
              fullWidth
              variant="outlined"
              size="small"
              onClick={() => setOpen(true)}
            >
              Edit
            </Button>
          )}
        </Box>
      </CardContent>
      <EquipmentDialog
        open={open}
        onClose={() => setOpen(false)}
        onSave={handleSave}
        editing={true}
        form={form}
        setForm={setForm}
      />
    </Card>
  );
}
