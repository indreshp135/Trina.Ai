import React, { useEffect, useState } from 'react';
import { Center, Container, SimpleGrid, Title } from '@mantine/core';
import { useLoading } from '@/hooks/useLoading';
import { getJAOfCandidateRequest } from '@/utils/requests';
import { StatsCard } from './ViewCard';

export default function AppliedJobs() {
  const { request } = useLoading();
  const [data, setData] = useState<any>(null);

  const getData = async () => {
    const response = await request(getJAOfCandidateRequest);
    setData(response.data);
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <Container>
      <Center>
        <Title order={1}>Applied Jobs</Title>
      </Center>
      <SimpleGrid cols={3} spacing="ms">
        {data && data.map((job: any) => <StatsCard key={job.id} job={job.job_id} />)}
      </SimpleGrid>
    </Container>
  );
}
