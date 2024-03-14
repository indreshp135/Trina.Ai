import {
  Badge,
  Flex,
  Group,
  Paper,
  Stack,
  Text,
  Title,
  RingProgress,
  Center,
  Tabs,
  Container,
} from '@mantine/core';
import { IconNotebook, IconPresentationAnalytics, IconTools } from '@tabler/icons-react';
import { Viewer, Worker } from '@react-pdf-viewer/core';
import { defaultLayoutPlugin } from '@react-pdf-viewer/default-layout';
import data from './data.json';
import { UserCard } from './UserCard';
import { Analysis } from './Tabs/Analysis';
import { Education } from './Tabs/Education';
import { Experience } from './Tabs/Experience';

// Import styles
import '@react-pdf-viewer/core/lib/styles/index.css';
import '@react-pdf-viewer/default-layout/lib/styles/index.css';

import pdf from './resume.pdf';

export default function CandidateView() {
  const { resume, analysis } = data;

  // Create new plugin instance
  const defaultLayoutPluginInstance = defaultLayoutPlugin();
  return (
    <>
      <Flex gap="md">
        <UserCard
          name={resume.personal_information.name}
          email={resume.personal_information.email}
          phone={resume.personal_information.phone}
        />
        <Paper p="lg" radius="md" withBorder>
          <Stack gap="md" align="stretch" justify="space-between">
            <Title order={3}>Summary</Title>
            <Text size="md">{resume.summary}</Text>
            <div>
              <Title order={3} style={{ marginBottom: 10 }}>
                Skills
              </Title>
              <Group>
                {resume.skills.map((skill) => (
                  <Badge key={skill} variant="light" color="blue" style={{ marginRight: 10 }}>
                    {skill}
                  </Badge>
                ))}
              </Group>
            </div>
          </Stack>
        </Paper>
        <Paper p="lg" radius="md" withBorder>
          <Center>
            <RingProgress
              roundCaps
              thickness={24}
              size={220}
              label={
                <Text
                  size="lg"
                  ta="center"
                  fw={700}
                  c={analysis.rating > 5 ? (analysis.rating > 7.5 ? 'green' : 'yellow') : 'red'}
                >
                  {analysis.rating}/10
                </Text>
              }
              sections={[
                {
                  value: analysis.rating * 10,
                  color: analysis.rating > 5 ? (analysis.rating > 7.5 ? 'green' : 'yellow') : 'red',
                },
              ]}
            />
          </Center>

          <Text size="lg" ta="center" mt="sm">
            Resume Score
          </Text>
        </Paper>
      </Flex>
      <Paper mt="lg" p="lg" radius="md" withBorder>
        <Tabs variant="outline" radius="md" defaultValue="Analysis">
          <Tabs.List grow>
            <Tabs.Tab value="Analysis" leftSection={<IconPresentationAnalytics />}>
              Analysis
            </Tabs.Tab>
            <Tabs.Tab value="Education and Experience" leftSection={<IconTools />}>
              Education and Experience
            </Tabs.Tab>
            <Tabs.Tab value="Resume" leftSection={<IconNotebook />}>
              Resume
            </Tabs.Tab>
          </Tabs.List>
          <Tabs.Panel value="Analysis">
            <Analysis analysis={analysis} />
          </Tabs.Panel>
          <Tabs.Panel value="Education and Experience">
            <Education education={resume.education} />
            <Experience experience={resume.work_experience} />
          </Tabs.Panel>
          <Tabs.Panel value="Resume">
            <Container mt="md">
              <Worker workerUrl="https://unpkg.com/pdfjs-dist@3.4.120/build/pdf.worker.min.js">
                <Viewer fileUrl={pdf} plugins={[defaultLayoutPluginInstance]} />
              </Worker>
            </Container>
          </Tabs.Panel>
        </Tabs>
      </Paper>
    </>
  );
}
