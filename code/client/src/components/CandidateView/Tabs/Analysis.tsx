import { Title, Container, List, ThemeIcon, rem, Stack, Text } from '@mantine/core';
import { IconCircleDashed } from '@tabler/icons-react';

export default function Analysis({
  analysis,
}: {
  analysis: {
    relevantSkillsAndExperience: string[];
    areasForConsideration: string[];
    overallSummary: string;
  };
}) {
  console.log(analysis);
  return (
    <Container m="md">
      <Stack gap="md">
        <Title order={3}>Overall Summary</Title>
        <Text size="md">{analysis.overallSummary}</Text>
        <Title order={3}>Relevant Skills and Experience</Title>
        <List
          withPadding
          icon={
            <ThemeIcon color="blue" size={24} radius="xl">
              <IconCircleDashed style={{ width: rem(16), height: rem(16) }} />
            </ThemeIcon>
          }
        >
          {analysis.relevantSkillsAndExperience.map((skill) => (
            <List.Item key={skill}>{skill}</List.Item>
          ))}
        </List>
        <Title order={3}>Areas for Consideration</Title>
        <List
          withPadding
          icon={
            <ThemeIcon color="red" size={24} radius="xl">
              <IconCircleDashed style={{ width: rem(16), height: rem(16) }} />
            </ThemeIcon>
          }
        >
          {analysis.areasForConsideration.map((area) => (
            <List.Item key={area}>{area}</List.Item>
          ))}
        </List>
      </Stack>
    </Container>
  );
}
