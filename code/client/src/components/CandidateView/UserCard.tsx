import { Avatar, Text, Paper, Stack } from '@mantine/core';

export default function UserCard({
  name,
  email,
  phone,
}: {
  name: string;
  email: string;
  phone: string;
}) {
  return (
    <Paper radius="md" withBorder p="lg" bg="var(--mantine-color-body)">
      <Stack gap="xs" align="center">
        <Avatar
          src={`https://ui-avatars.com/api/?background=random&name=${name}`}
          size={120}
          radius={120}
          mx="auto"
        />
        <Text ta="center" fz="lg" fw={500} mt="md">
          {name}
        </Text>
        <Text ta="center" c="dimmed" fz="sm">
          {email}
        </Text>
        <Text ta="center" c="dimmed" fz="sm">
          {phone}
        </Text>
      </Stack>
    </Paper>
  );
}
