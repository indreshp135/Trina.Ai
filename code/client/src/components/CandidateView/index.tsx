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
  LoadingOverlay,
} from '@mantine/core';
import {
  IconAccessPoint,
  IconBrowser,
  IconNotebook,
  IconPresentationAnalytics,
  IconTools,
} from '@tabler/icons-react';
import '@mantine/charts/styles.css';
import { lazy, Suspense, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { LineChart } from '@mantine/charts';
import { preloadVideo } from '@remotion/preload';
import { useLoading } from '@/hooks/useLoading';
import { getCandidateRequest, getAnswersRequest } from '@/utils/requests';
import { BACKEND_URL } from '@/config';

const UserCard = lazy(() => import('./UserCard'));
const Analysis = lazy(() => import('./Tabs/Analysis'));
const Education = lazy(() => import('./Tabs/Education'));
const Experience = lazy(() => import('./Tabs/Experience'));
const Resume = lazy(() => import('./Tabs/Resume'));
const AnswersTab = lazy(() => import('./Tabs/AnswersTab'));

export default function CandidateView({ interviewed }: { interviewed?: boolean }) {
  const { id } = useParams();

  const [resume, setResume] = useState({
    personal_information: {
      name: '',
      email: '',
      phone: '',
    },
    summary: '',
    skills: [],
    education: [],
    work_experience: [],
  });

  const [analysis, setAnalysis] = useState({
    relevantSkillsAndExperience: [],
    areasForConsideration: [],
    overallSummary: '',
    rating: 0,
  });

  const [answer_analysis, setAnswerAnalysis] = useState({
    technicalKnowledgeRating: 0,
    communicationSkillsRating: 0,
    confidenceRating: 0,
    responsibilityRating: 0,
    positives: [],
    negatives: [],
    overallSummary: '',
  });

  const [resumePDF, setResumePDF] = useState('' as string);

  const { request } = useLoading();

  const [interview, setInterview] = useState<AnswerDataType[]>([]);

  const prefetch = async () => {
    if (!id) return;
    const response = await request(() => getAnswersRequest(id));
    if (response) {
      await setInterview(response.data.list_of_videos);
    }
    interview.forEach((videos: AnswerDataType) => {
      preloadVideo(BACKEND_URL + videos.url);
    });
  };

  const getData = async () => {
    if (!id) return;
    const response = await request(() => getCandidateRequest(id));
    setResume(
      JSON.parse(response.data.resume_analysis.replace('\n', '').replace('\\"', '"')).resume
    );

    setAnalysis(
      JSON.parse(response.data.resume_analysis.replace('\n', '').replace('\\"', '"')).analysis
    );
    if (interviewed)
      setAnswerAnalysis(
        JSON.parse(response.data.answer_analysis.replace('\n', '').replace('\\"', '"')).analysis
      );

    setResumePDF(response.data.resume_pdf);

    console.log(
      JSON.parse(response.data.answer_analysis.replace('\n', '').replace('\\"', '"')).analysis
    );
  };

  useEffect(() => {
    getData();
    if (interviewed) prefetch();
  }, [id]);

  return (
    <>
      <Flex gap="md">
        <Suspense
          fallback={
            <LoadingOverlay
              loaderProps={{
                type: 'bars',
              }}
            />
          }
        >
          <UserCard
            name={resume.personal_information.name}
            email={resume.personal_information.email}
            phone={resume.personal_information.phone}
          />
        </Suspense>
        <Paper p="lg" radius="md" withBorder>
          <Stack gap="md" align="stretch" justify="space-between">
            <Title order={3}>Summary</Title>
            <Text size="md">{resume.summary}</Text>
            <div>
              <Title order={3} style={{ marginBottom: 10 }}>
                Skills
              </Title>
              <Group>
                {resume.skills.slice(10).map((skill) => (
                  <Badge key={skill} variant="light" color="blue">
                    {skill}
                  </Badge>
                ))}
              </Group>
            </div>
          </Stack>
        </Paper>
        <Paper p="lg" radius="md" withBorder>
          <Center>
            {interviewed ? (
              <LineChart
                h={200}
                w={300}
                tickLine="xy"
                gridAxis="xy"
                data={[
                  {
                    product: 'Resume Score',
                    value: analysis.rating,
                  },
                  {
                    product: 'Technical Knowledge',
                    value: answer_analysis.technicalKnowledgeRating,
                  },
                  {
                    product: 'Communication Skills',
                    value: answer_analysis.communicationSkillsRating,
                  },
                  { product: 'Confidence', value: answer_analysis.confidenceRating },
                  { product: 'Responsibility', value: answer_analysis.responsibilityRating },
                ]}
                dataKey="product"
                series={[{ name: 'value', color: 'indigo' }]}
              />
            ) : (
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
                    color:
                      analysis.rating > 5 ? (analysis.rating > 7.5 ? 'green' : 'yellow') : 'red',
                  },
                ]}
              />
            )}
          </Center>

          <Text size="lg" ta="center" mt="sm">
            Score
          </Text>
        </Paper>
      </Flex>
      <Paper mt="lg" p="lg" radius="md" withBorder>
        <Tabs variant="outline" radius="md" defaultValue="Education and Experience">
          <Tabs.List grow>
            <Tabs.Tab value="Education and Experience" leftSection={<IconTools />}>
              Education and Experience
            </Tabs.Tab>
            {interviewed && (
              <>
                <Tabs.Tab value="Interview Details" leftSection={<IconAccessPoint />}>
                  Interview Details
                </Tabs.Tab>
                <Tabs.Tab value="Interview Analysis" leftSection={<IconBrowser />}>
                  Interview Analysis
                </Tabs.Tab>
              </>
            )}
            <Tabs.Tab value="Resume Analysis" leftSection={<IconPresentationAnalytics />}>
              Resume Analysis
            </Tabs.Tab>
            <Tabs.Tab value="Resume" leftSection={<IconNotebook />}>
              Resume
            </Tabs.Tab>
          </Tabs.List>
          <Tabs.Panel value="Resume Analysis">
            <Suspense
              fallback={
                <LoadingOverlay
                  loaderProps={{
                    type: 'bars',
                  }}
                />
              }
            >
              <Analysis analysis={analysis} />
            </Suspense>
          </Tabs.Panel>
          <Tabs.Panel value="Interview Analysis">
            <Suspense
              fallback={
                <LoadingOverlay
                  loaderProps={{
                    type: 'bars',
                  }}
                />
              }
            >
              <Analysis
                analysis={{
                  relevantSkillsAndExperience: answer_analysis.positives,
                  areasForConsideration: answer_analysis.negatives,
                  overallSummary: answer_analysis.overallSummary,
                }}
              />
            </Suspense>
          </Tabs.Panel>
          <Tabs.Panel value="Interview Details">
            <Suspense
              fallback={
                <LoadingOverlay
                  loaderProps={{
                    type: 'bars',
                  }}
                />
              }
            >
              <AnswersTab answers={interview} />
            </Suspense>
          </Tabs.Panel>
          <Tabs.Panel value="Education and Experience">
            <Suspense
              fallback={
                <LoadingOverlay
                  loaderProps={{
                    type: 'bars',
                  }}
                />
              }
            >
              <Education education={resume.education} />
              <Experience experience={resume.work_experience} />
            </Suspense>
          </Tabs.Panel>
          <Tabs.Panel value="Resume">
            <Container mt="md">
              <Resume resume={resumePDF} />
            </Container>
          </Tabs.Panel>
        </Tabs>
      </Paper>
    </>
  );
}
