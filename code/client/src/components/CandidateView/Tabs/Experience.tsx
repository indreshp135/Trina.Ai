import { Group, Stack, Text, Title, Card, Badge, List, SimpleGrid } from '@mantine/core';
import { IconTool } from '@tabler/icons-react';

export default function Experience({
  experience,
}: {
  experience: {
    position: string;
    company: string;
    start_date: string;
    end_date: string | null;
    responsibilities: string[];
  }[];
}) {
  return (
    <Stack gap="md" m="md" justify="center">
      <Title order={3}>Experience</Title>

      <SimpleGrid cols={2} spacing="md">
        {experience.map((exp) => (
          <Card withBorder padding="lg" radius="md">
            <Group justify="space-between">
              <IconTool type="mark" size="2rem" />
              <Badge>
                {exp.start_date} - {exp.end_date ? exp.end_date : 'Present'}
              </Badge>
            </Group>

            <Text fz="lg" fw={700} mt="md">
              {exp.position} at {exp.company}
            </Text>
            <List>
              {exp.responsibilities.map((resp) => (
                <List.Item key={resp}>{resp}</List.Item>
              ))}
            </List>
          </Card>
        ))}
      </SimpleGrid>
    </Stack>
  );
}
