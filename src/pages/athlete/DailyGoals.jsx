import React from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  Checkbox,
  Chip,
  Stack,
  Tab,
  Tabs,
  Typography
} from '@mui/material';
import usePageState from '../../hooks/usePageState';
import LoadingSkeletons from '../../components/LoadingSkeletons';
import ErrorState from '../../components/ErrorState';
import { mockGoalWeek } from '../../mock/data';

export default function AthleteGoals() {
  const { isLoading, isError, onRetry } = usePageState();
  const [tab, setTab] = React.useState(0);
  const [weekPlan, setWeekPlan] = React.useState(mockGoalWeek);

  if (isLoading) return <LoadingSkeletons lines={4} />;
  if (isError) return <ErrorState onRetry={onRetry} />;

  const today = weekPlan[0];

  const toggleTask = (taskId) => {
    setWeekPlan((prev) =>
      prev.map((day, index) => {
        if (index !== 0) return day;
        return {
          ...day,
          tasks: day.tasks.map((task) =>
            task.id === taskId ? { ...task, done: !task.done } : task
          )
        };
      })
    );
  };

  return (
    <Stack spacing={3}>
      <Tabs value={tab} onChange={(event, value) => setTab(value)}>
        <Tab label="Today" />
        <Tab label="Week" />
        <Tab label="History" />
      </Tabs>
      {tab === 0 && (
        <Card>
          <CardContent>
            <Stack spacing={2}>
              <Typography variant="h6">Today</Typography>
              {today.isRestDay ? (
                <Chip label="Rest Day" color="success" />
              ) : (
                today.tasks.map((task) => (
                  <Box key={task.id} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Checkbox checked={task.done} onChange={() => toggleTask(task.id)} />
                    <Typography>{task.task}</Typography>
                  </Box>
                ))
              )}
              <Button variant="outlined">Log completion</Button>
            </Stack>
          </CardContent>
        </Card>
      )}
      {tab === 1 && (
        <Stack spacing={2}>
          {weekPlan.map((day) => (
            <Card key={day.date}>
              <CardContent>
                <Typography variant="subtitle1">{day.date}</Typography>
                {day.isRestDay ? (
                  <Chip label="Rest" color="success" />
                ) : (
                  <Stack direction="row" spacing={1} flexWrap="wrap">
                    {day.tasks.map((task) => (
                      <Chip key={task.id} label={task.task} variant="outlined" />
                    ))}
                  </Stack>
                )}
              </CardContent>
            </Card>
          ))}
        </Stack>
      )}
      {tab === 2 && (
        <Card>
          <CardContent>
            <Typography variant="h6">History</Typography>
            <Typography color="text.secondary">Your past 14 days of goals will appear here.</Typography>
          </CardContent>
        </Card>
      )}
    </Stack>
  );
}
