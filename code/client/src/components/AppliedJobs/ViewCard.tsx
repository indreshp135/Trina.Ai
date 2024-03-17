import { ThemeIcon, Text, Group, Badge, Paper, rem } from '@mantine/core';
import { IconBrandAlpineJs } from '@tabler/icons-react';
import classes from './ViewCard.module.css';

export function StatsCard({ job }: { job: JobDataType }) {
  return (
    <Paper radius="md" withBorder className={classes.card} mt={20}>
      <ThemeIcon className={classes.icon} size={60} radius={60}>
        <IconBrandAlpineJs style={{ width: rem(32), height: rem(32) }} stroke={1.5} />
      </ThemeIcon>

      <Text ta="center" fw={700} className={classes.title}>
        {job.title}
      </Text>
      <Text c="dimmed" ta="center" fz="sm">
        {job.job_code}
      </Text>

      <Group justify="space-between" mt="xs">
        <Text fz="sm" c="dimmed">
          {job.lob}
        </Text>
        <Badge color={new Date(job.closing_date) >= new Date() ? 'teal' : 'red'} size="sm">
          {new Date(job.closing_date) >= new Date() ? 'Open' : 'Closed'}
        </Badge>
      </Group>
    </Paper>
  );
}
