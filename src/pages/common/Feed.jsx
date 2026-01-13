import React from 'react';
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  IconButton,
  Menu,
  MenuItem,
  Stack,
  TextField,
  Typography
} from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { useAppContext } from '../../context/AppContext';
import ReportDialog from '../../components/ReportDialog';
import usePageState from '../../hooks/usePageState';
import LoadingSkeletons from '../../components/LoadingSkeletons';
import ErrorState from '../../components/ErrorState';
import EmptyState from '../../components/EmptyState';

export default function Feed() {
  const { users, feedPosts, setFeedPosts } = useAppContext();
  const { isLoading, isEmpty, isError, onRetry } = usePageState();
  const [menuAnchor, setMenuAnchor] = React.useState(null);
  const [reportOpen, setReportOpen] = React.useState(false);

  if (isLoading) return <LoadingSkeletons lines={6} />;
  if (isError) return <ErrorState onRetry={onRetry} />;
  if (isEmpty) {
    return (
      <EmptyState
        title="No posts yet"
        description="Start a conversation and share progress updates."
        actionLabel="Create post"
      />
    );
  }

  const handlePost = () => {
    setFeedPosts((prev) => [
      {
        id: `post-${Date.now()}`,
        authorId: users[0].id,
        text: 'New post draft from UI',
        createdAt: 'Just now',
        sports: ['Track Sprint'],
        score: 84
      },
      ...prev
    ]);
  };

  return (
    <Stack spacing={3}>
      <Card>
        <CardContent>
          <Stack spacing={2}>
            <Typography variant="h6">Post update</Typography>
            <TextField label="Share your update" multiline minRows={3} />
            <Stack direction="row" spacing={2}>
              <Button variant="outlined">Attach media</Button>
              <Button variant="contained" onClick={handlePost}>
                Publish
              </Button>
            </Stack>
          </Stack>
        </CardContent>
      </Card>
      {feedPosts.map((post) => {
        const author = users.find((user) => user.id === post.authorId);
        return (
          <Card key={post.id}>
            <CardContent>
              <Stack spacing={2}>
                <Stack direction="row" justifyContent="space-between">
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Avatar>{author?.name?.[0]}</Avatar>
                    <Box>
                      <Typography variant="subtitle1">{author?.name}</Typography>
                      <Typography variant="caption" color="text.secondary">
                        {post.createdAt}
                      </Typography>
                    </Box>
                  </Stack>
                  <IconButton onClick={(event) => setMenuAnchor(event.currentTarget)}>
                    <MoreVertIcon />
                  </IconButton>
                </Stack>
                <Typography>{post.text}</Typography>
                <Stack direction="row" spacing={1}>
                  {post.sports?.map((sport) => (
                    <Chip key={sport} label={sport} variant="outlined" />
                  ))}
                  {post.score && <Chip label={`Score ${post.score}`} color="primary" />}
                </Stack>
              </Stack>
            </CardContent>
          </Card>
        );
      })}
      <Menu anchorEl={menuAnchor} open={Boolean(menuAnchor)} onClose={() => setMenuAnchor(null)}>
        <MenuItem
          onClick={() => {
            setMenuAnchor(null);
            setReportOpen(true);
          }}
        >
          Report content
        </MenuItem>
      </Menu>
      <ReportDialog
        open={reportOpen}
        onClose={() => setReportOpen(false)}
        onSubmit={() => setReportOpen(false)}
        title="Report content"
      />
    </Stack>
  );
}
