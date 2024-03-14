import { useState, useEffect } from 'react';
import { ActionIcon, Center, Container, Group, Title, Tooltip } from '@mantine/core';
import { IconPlus } from '@tabler/icons-react';
import { useNavigate } from 'react-router-dom';
import { useLoading } from '@/hooks/useLoading';
import { getAllJobsRequest } from '@/utils/requests';
import { JobCard } from './JobCard';

export function JobList() {
  const { request } = useLoading();

  const [jobs, setJobs] = useState<JobDataType[]>([]);

  const fetchJobs = async () => {
    const response = await request(getAllJobsRequest);
    if (response.status === 200) {
      setJobs(response.data);
    }
  };

  const navigate = useNavigate();

  useEffect(() => {
    fetchJobs();
  }, []);

  return (
    <Container size="responsive">
      <Center>
        <Title order={1}>Job List</Title>
      </Center>
      <Group justify="space-around" p="md">
        {jobs.map((job) => (
          <JobCard
            key={job.job_id}
            id={job.job_id}
            title={job.title}
            jobCode={job.job_code}
            location={job.location}
            lob={job.lob}
            createdAt={job.created_at}
          />
        ))}
      </Group>
      <Tooltip data-mantine-composable label="Create new job" position="left">
        <ActionIcon
          variant="filled"
          color="teal"
          radius="xl"
          size="xl"
          style={{
            position: 'fixed',
            bottom: 20,
            right: 20,
          }}
          onClick={() => navigate('/create-job')}
        >
          <IconPlus />
        </ActionIcon>
      </Tooltip>
    </Container>
  );
}
