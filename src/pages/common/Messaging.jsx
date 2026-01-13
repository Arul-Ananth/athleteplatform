import React from 'react';
import {
  Alert,
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  List,
  ListItemButton,
  ListItemText,
  Snackbar,
  Stack,
  TextField,
  Typography
} from '@mui/material';
import { useAppContext } from '../../context/AppContext';
import ReportDialog from '../../components/ReportDialog';
import ChatMessageBubble from '../../components/ChatMessageBubble';
import usePageState from '../../hooks/usePageState';
import LoadingSkeletons from '../../components/LoadingSkeletons';
import ErrorState from '../../components/ErrorState';
import EmptyState from '../../components/EmptyState';

export default function Messaging() {
  const { currentUser, users, messages, setMessages } = useAppContext();
  const { isLoading, isEmpty, isError, onRetry } = usePageState();
  const [activeUserId, setActiveUserId] = React.useState(messages[0]?.fromUser);
  const [reportOpen, setReportOpen] = React.useState(false);
  const [reportTarget, setReportTarget] = React.useState(null);
  const [snackbarOpen, setSnackbarOpen] = React.useState(false);
  const [reportedIds, setReportedIds] = React.useState([]);
  const [conversationReported, setConversationReported] = React.useState(false);
  const [text, setText] = React.useState('');

  if (isLoading) return <LoadingSkeletons lines={6} />;
  if (isError) return <ErrorState onRetry={onRetry} />;
  if (isEmpty) {
    return (
      <EmptyState
        title="No messages yet"
        description="Start a verified conversation to connect."
        actionLabel="Find athletes"
      />
    );
  }

  const partner = users.find((user) => user.id === activeUserId);
  const conversation = messages.filter(
    (msg) =>
      (msg.fromUser === currentUser?.id && msg.toUser === activeUserId) ||
      (msg.fromUser === activeUserId && msg.toUser === currentUser?.id)
  );

  const canMessage = currentUser?.isVerified && partner?.isVerified;

  const handleSend = () => {
    if (!text.trim()) return;
    setMessages((prev) => [
      ...prev,
      {
        id: `m-${Date.now()}`,
        fromUser: currentUser.id,
        toUser: activeUserId,
        text,
        createdAt: 'Just now',
        reportedFlag: false
      }
    ]);
    setText('');
  };

  const handleReport = (message) => {
    setReportTarget({ type: 'message', message });
    setReportOpen(true);
  };

  const handleSubmitReport = () => {
    if (reportTarget?.message) {
      setReportedIds((prev) => [...prev, reportTarget.message.id]);
    }
    if (reportTarget?.type === 'conversation') {
      setConversationReported(true);
    }
    setReportOpen(false);
    setSnackbarOpen(true);
  };

  return (
    <GridLayout>
      <Card>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 2 }}>
            Chats
          </Typography>
          <List>
            {users
              .filter((user) => user.id !== currentUser?.id)
              .map((user) => (
                <ListItemButton key={user.id} selected={activeUserId === user.id} onClick={() => setActiveUserId(user.id)}>
                  <ListItemText primary={user.name} secondary={user.isVerified ? 'Verified' : 'Unverified'} />
                </ListItemButton>
              ))}
          </List>
        </CardContent>
      </Card>
      <Card>
        <CardContent sx={{ height: '100%' }}>
          <Stack spacing={2} sx={{ height: '100%' }}>
            <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between">
              <Stack direction="row" spacing={2} alignItems="center">
                <Avatar>{partner?.name?.[0]}</Avatar>
                <Box>
                  <Typography variant="subtitle1">{partner?.name}</Typography>
                  <Typography variant="caption" color="text.secondary">
                    {partner?.isVerified ? 'Verified user' : 'Unverified user'}
                  </Typography>
                </Box>
              </Stack>
              <Stack direction="row" spacing={1} alignItems="center">
                {conversationReported && <Chip label="Reported" color="warning" variant="outlined" />}
                <Button
                  variant="outlined"
                  onClick={() => {
                    setReportTarget({ type: 'conversation' });
                    setReportOpen(true);
                  }}
                >
                  Report conversation
                </Button>
              </Stack>
            </Stack>
            <Alert severity="info">Chats are monitored to keep athletes safe.</Alert>
            <Divider />
            <Box sx={{ flex: 1, overflowY: 'auto' }}>
              {conversation.map((message) => (
                <ChatMessageBubble
                  key={message.id}
                  message={message}
                  isOwn={message.fromUser === currentUser?.id}
                  onReport={handleReport}
                  reported={reportedIds.includes(message.id)}
                />
              ))}
            </Box>
            <Divider />
            <Stack spacing={1}>
              {!canMessage && (
                <Alert severity="warning">
                  Only verified users can message. Complete verification to unlock chat.
                </Alert>
              )}
              <Stack direction="row" spacing={2}>
                <TextField
                  placeholder="Type a message"
                  fullWidth
                  value={text}
                  onChange={(event) => setText(event.target.value)}
                  disabled={!canMessage}
                />
                <Button variant="contained" onClick={handleSend} disabled={!canMessage}>
                  Send
                </Button>
              </Stack>
            </Stack>
          </Stack>
        </CardContent>
      </Card>
      <ReportDialog
        open={reportOpen}
        onClose={() => setReportOpen(false)}
        onSubmit={handleSubmitReport}
        title={reportTarget?.type === 'conversation' ? 'Report conversation' : 'Report message'}
      />
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={() => setSnackbarOpen(false)}
        message="Report sent to staff"
      />
    </GridLayout>
  );
}

function GridLayout({ children }) {
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', md: '320px 1fr' },
        gap: 2
      }}
    >
      {children}
    </Box>
  );
}
