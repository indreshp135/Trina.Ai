import { Card, Text, Group, Badge, Button, Flex, Divider } from '@mantine/core';
import { IconMapPin, IconRecharging } from '@tabler/icons-react';
import { useNavigate } from 'react-router-dom';
import classes from './style.module.css';

export function JobCard({
  id,
  title,
  jobCode,
  location,
  lob,
  createdAt,
}: {
  id: number;
  title: string;
  jobCode: string;
  location: string[];
  lob: string;
  createdAt: string;
}) {
  const navigate = useNavigate();
  return (
    <Card withBorder radius="md" className={classes.card}>
      <Group justify="space-between" p="md">
        <div>
          <Text fw={500}>{jobCode}</Text>
          <Text fz="xs" c="dimmed">
            {title}
          </Text>
        </div>
        <Badge variant="outline">
          {new Date(createdAt).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </Badge>
      </Group>

      <Divider />

      <Flex justify="space-between" p="md">
        <Flex>
          <IconMapPin size="1.05rem" className={classes.icon} stroke={1.5} />
          <Text size="xs">{location.join(', ')}</Text>
        </Flex>
        <Flex>
          <IconRecharging size="1.05rem" className={classes.icon} stroke={1.5} />
          <Text size="xs">{lob}</Text>
        </Flex>
      </Flex>

      <Divider />

      <Group gap={30} p="md">
        <div>
          <Text fz="xl" fw={700} style={{ lineHeight: 1 }}>
            168
          </Text>
          <Text fz="sm" c="dimmed" fw={500} style={{ lineHeight: 1 }} mt={3}>
            Resumes
          </Text>
        </div>

        <Button radius="xl" style={{ flex: 1 }} onClick={() => navigate(`/job/${id}`)}>
          Check Resumes
        </Button>
      </Group>
    </Card>
  );
}
