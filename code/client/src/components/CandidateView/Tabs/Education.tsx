import { Group, Stack, Text, Title, Card, Badge } from '@mantine/core';
import { IconSchool } from '@tabler/icons-react';

export default function Education({
  education,
}: {
  education: {
    degree: string;
    major: string;
    school: string;
    graduation_year: number;
  }[];
}) {
  return (
    <Stack gap="md" m="md">
      <Title order={3}>Education</Title>
      <Group justify="start" gap="md">
        {education.map((edu) => (
          <Card withBorder padding="lg" radius="md">
            <Group justify="space-between">
              <IconSchool type="mark" size="2rem" />
              <Badge>{edu.graduation_year}</Badge>
            </Group>

            <Text fz="lg" fw={500} mt="md">
              {edu.degree} in {edu.major}
            </Text>
            <Text fz="sm" c="dimmed" mt={5}>
              {edu.school}
            </Text>
          </Card>
        ))}
      </Group>
    </Stack>
  );
}
