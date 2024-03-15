import { useState, useEffect } from 'react';
import { Center, Container, Paper, Title } from '@mantine/core';
import { useParams } from 'react-router-dom';
import { useLoading } from '@/hooks/useLoading';
import { ViewCard } from './ViewCard';
import { getJobRequest } from '@/utils/requests';

export default function JobView({ apply }: { apply?: boolean }) {
  const { request } = useLoading();

  const { id } = useParams();

  const [job, setJob] = useState<JobDataType>();

  const getJob = async () => {
    if (!id) return;
    const response = await request(() => getJobRequest(id));
    if (response.status === 200) {
      setJob(response.data);
    }
  };

  useEffect(() => {
    getJob();
  }, [id]);

  return (
    <Container>
      <ViewCard
        id={job?.job_id}
        location={job?.location}
        title={job?.title}
        lob={job?.lob}
        jobCode={job?.job_code}
        apply={apply || false}
      />

      <Center m="md">
        <Title order={3}>Job Description</Title>
      </Center>
      <Paper mt={20} p="lg" radius="md" shadow="md" withBorder>
        {job?.description && <div dangerouslySetInnerHTML={{ __html: job?.description }} />}
      </Paper>
    </Container>
  );
}
