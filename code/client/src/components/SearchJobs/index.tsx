/* eslint-disable */
import { useState, useEffect } from 'react';
import { Accordion, ActionIcon, Anchor, Badge, Box, Checkbox, Container, Divider, Group, Input, Paper, Stack, Text, Title, Tooltip } from '@mantine/core';
import { IconPlus } from '@tabler/icons-react';
import { useNavigate } from 'react-router-dom';
import { useMantineReactTable, MantineReactTable } from 'mantine-react-table';
import { useLoading } from '@/hooks/useLoading';
import { Grid } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { Button, Collapse } from '@mantine/core';
import {
  getAllClosedJobsRequest,
  getAllInterviewedJobsRequest,
  getAllOpenJobsRequest,
} from '@/utils/requests';

export default function SearchJob({
  closed,
  client,
  interviewed,
}: {
  closed?: boolean;
  client?: boolean;
  interviewed?: boolean;
}) {
  const { request } = useLoading();
  
  const [filteredJobs , setFilteredJobs] = useState<any>();
  const [jobs, setJobs] = useState<JobDataType[]>([
    {
      job_id: -1,
      title: '',
      job_code: '',
      lob: 'ICS',
      location: [],
      created_at: new Date().toISOString(),
      closing_date: new Date().toISOString(),
      description: '',
    },
  ]);

  const fetchJobs = async () => {
    const response = await request(
      closed
        ? getAllClosedJobsRequest
        : interviewed
          ? getAllInterviewedJobsRequest
          : getAllOpenJobsRequest
    );
    if (response.status === 200) {
      setJobs(response.data);
      setFilteredJobs(response.data)
    }
  };

  const navigate = useNavigate();

  useEffect(() => {
    fetchJobs();
  }, [closed, client, interviewed]);
  const [opened, { toggle }] = useDisclosure(false);
  return (
    <Container size="responsive">
      <Title ta="left"  fw={300} order={1}>
        Find Jobs
      </Title>
      <Input p={10} py={15} placeholder="Search " />
      { filteredJobs && filteredJobs.length !== 0 &&<Grid   mih={400} h={'auto'}   justify="space-between" p={10}>
     
      <Grid.Col  span={9}  >
      <Paper >
      { filteredJobs.map((x:any, i:number)=>
            <Box py={15}  px={30}>
            <Anchor href={`/search-jobs/${x.job_id}`}   target="_blank">{x.title} </Anchor>
        <Group flex={'row'}>
              <Text>{x.job_code}</Text>
              <Divider size="sm" orientation="vertical" />
              {x.location.map((xx:any, ii:number)=><div>
            
                <Text>{ii===x.location.length -1? `${xx}, `: `${xx}` }</Text>
              <Divider size="sm" orientation="vertical" />
              
                </div>
              )}
             
              <Text>{x.lob}</Text>
              <Divider size="sm" orientation="vertical" />
              <Text>Posting Date: {x.created_at}</Text>
              <Divider size="sm" orientation="vertical" />
              <Text>Posting End Date: {x.closing_date}</Text>
              
            </Group>
            </Box>
      )}
  </Paper>
      </Grid.Col>
      <Grid.Col span={2.9} >
        <Paper p={5} px={10} mih={'100%'} >
      <Text   size="lg">Filter Jobs</Text>
      <Divider size="xs" />
      <Accordion defaultValue="">
      <Accordion.Item key={'Region'} value={'Location'}>
      <Accordion.Control>{'Region'}</Accordion.Control>
      <Accordion.Panel>
      <Stack>
      <Checkbox value={'HYD'} onChange={() => {}} label="Hyderabad" />
      <Checkbox value={'CHN'} onChange={() => {}}  label="Chennai" />
      <Checkbox value={'BLR'} onChange={() => {}}  label="Bangalore" />
    </Stack>
      </Accordion.Panel>
    </Accordion.Item>
    </Accordion>
    <Accordion defaultValue="">
      <Accordion.Item key={'LOB'} value={'LOB'}>
      <Accordion.Control>{'LOB'}</Accordion.Control>
      <Accordion.Panel>
      <Stack>
      <Checkbox onChange={() => {}} label="TCOO" />
      <Checkbox  onChange={() => {}}  label="CCIBT" />
      <Checkbox  onChange={() => {}} label="CLT" />
      <Checkbox  onChange={() => {}} label="ICS" />
    </Stack>
      </Accordion.Panel>
    </Accordion.Item>
    </Accordion>
      </Paper>
      </Grid.Col>
    </Grid>}
    </Container>
  );
}
