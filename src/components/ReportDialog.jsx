import React, { useState } from 'react';
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  MenuItem,
  Stack,
  TextField,
  Typography
} from '@mui/material';

const reasons = ['Harassment', 'Inappropriate content', 'Spam', 'Safety concern', 'Other'];

export default function ReportDialog({ open, onClose, onSubmit, title = 'Report' }) {
  const [reason, setReason] = useState(reasons[0]);
  const [notes, setNotes] = useState('');

  const handleSubmit = () => {
    onSubmit({ reason, notes });
    setNotes('');
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>{title}</DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ mt: 1 }}>
          <Typography variant="body2" color="text.secondary">
            Reports are sent to our internal safety team for review.
          </Typography>
          <TextField
            select
            label="Reason"
            value={reason}
            onChange={(event) => setReason(event.target.value)}
          >
            {reasons.map((item) => (
              <MenuItem key={item} value={item}>
                {item}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            label="Additional notes"
            multiline
            minRows={3}
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
          />
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={handleSubmit}>
          Submit report
        </Button>
      </DialogActions>
    </Dialog>
  );
}
