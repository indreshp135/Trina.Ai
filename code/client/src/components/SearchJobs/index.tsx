import { useState, useEffect } from 'react';
import {
  Accordion,
  Anchor,
  Flex,
  Checkbox,
  Container,
  Divider,
  Group,
  Input,
  Paper,
  Stack,
  Text,
  Title,
  Grid,
  Badge,
  Notification,
  rem,
} from '@mantine/core';
import { IconX } from '@tabler/icons-react';
import { useLoading } from '@/hooks/useLoading';
import {
  getAllClosedJobsRequest,
  getAllInterviewedJobsRequest,
  getAllOpenJobsRequest,
} from '@/utils/requests';
import styles from './styles.module.css';

const xIcon = <IconX style={{ width: rem(20), height: rem(20) }} />;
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

  const [locationFilter, setLocationFilter] = useState<any>([]);
  const [lobFilter, setLobFilter] = useState<any>([]);
  const [noDataFlag, setNoDataFlag] = useState(false);
  const [query, setQuery] = useState('');
  const [filteredJobs, setFilteredJobs] = useState<JobDataType[]>([]);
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
      setFilteredJobs(response.data);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, [closed, client, interviewed]);

  const filterJob = (Query: any, LobFilter: any, LocationFilter: any) => {
    const arr = [];

    for (let i = 0; i < jobs.length; i += 1) {
      for (let j = 0; j < LocationFilter.length; j += 1) {
        if (jobs[i].location.indexOf(LocationFilter[j]) !== -1) {
          arr.push(jobs[i]);
        }
      }
    }

    for (let i = 0; i < jobs.length; i += 1) {
      for (let j = 0; j < LobFilter.length; j += 1) {
        if (jobs[i].lob === LobFilter[j]) {
          arr.push(jobs[i]);
        }
      }
    }
    const finalArr = arr.length === 0 ? jobs : arr;
    const resArr = [];
    for (let i = 0; i < finalArr.length; i += 1) {
      if (finalArr[i].title.toLocaleLowerCase().includes(Query.toLocaleLowerCase().trim())) {
        resArr.push(finalArr[i]);
      }
    }
    const finalResArr = resArr.length === 0 ? jobs : resArr;
    if (resArr.length === 0) {
      setNoDataFlag(true);
    }
    setFilteredJobs(finalResArr);
  };
  const handleQuery = (e: any) => {
    setQuery(e.target.value.trim());

    filterJob(e.target.value.trim(), lobFilter, locationFilter);
  };
  const handleLobFilter = (val: any) => {
    const arr = lobFilter;
    const index = arr.indexOf(val);

    if (index === -1) {
      arr.push(val);
    } else if (index !== -1) {
      arr.splice(index, 1);
    }
    setLobFilter(arr);

    filterJob(query, arr, locationFilter);
  };
  const handleLocationFilterArray = (val: any) => {
    const arr = locationFilter;
    const index = arr.indexOf(val);

    if (index === -1) {
      arr.push(val);
    } else if (index !== -1) {
      arr.splice(index, 1);
    }
    setLocationFilter(arr);

    filterJob(query, lobFilter, arr);
  };

  return (
    <Container size="responsive">
      <div className={styles.title}>
        <Title ta="left" fw={300} order={1}>
          Find Jobs
        </Title>
      </div>
      <Input
        p={10}
        py={15}
        placeholder="Search Jobs"
        value={query}
        onChange={(e) => handleQuery(e)}
      />
      {noDataFlag && (
        <Notification
          icon={xIcon}
          color="red"
          title="No data found , showing all results"
          onClick={() => {
            setNoDataFlag(false);
            setQuery('');
          }}
        />
      )}
      {filteredJobs && filteredJobs.length !== 0 && (
        <Grid mih={400} h="auto" justify="space-between" p={10}>
          <Grid.Col span={9}>
            {filteredJobs.map((x: JobDataType) => (
              <Paper mb="md">
                <Stack py={15} px={30}>
                  <Flex justify="space-between">
                    <Anchor size="xl" href={`/search-jobs/${x.job_id}`} target="_blank">
                      {x.title}{' '}
                    </Anchor>
                    <Badge color="green">
                      <Text size="sm">{x.job_code}</Text>
                    </Badge>
                  </Flex>
                  <Group flex="row">
                    <Text>{x.lob}</Text>
                    <Divider size="sm" orientation="vertical" />
                    {x.location.map((xx: any) => (
                      <Badge>{`${xx}`}</Badge>
                    ))}
                    <Divider size="sm" orientation="vertical" />
                    <Text c="dimmed">Posting Date:</Text>
                    <Text mx={-10}>{new Date(x.created_at).toDateString()}</Text>
                    <Divider size="sm" orientation="vertical" />
                    <Text c="dimmed">Closing Date:</Text>
                    <Text mx={-10}> {new Date(x.closing_date).toDateString()}</Text>
                  </Group>
                </Stack>
              </Paper>
            ))}
          </Grid.Col>
          <Grid.Col span={2.9}>
            <Paper p={5} px={10} mih="100%">
              <div className={styles.title}>
                <Text fw={500} size="lg">
                  Filter Jobs
                </Text>
              </div>
              <Divider size="xs" />
              <Accordion pl={10} pt={5} defaultValue="Location">
                <Accordion.Item key="Region" value="Location">
                  <Accordion.Control>Region</Accordion.Control>
                  <Accordion.Panel>
                    <Stack>
                      <Checkbox
                        value="HYD"
                        onChange={(e) => {
                          handleLocationFilterArray(e.target.value);
                        }}
                        label="Hyderabad"
                      />
                      <Checkbox
                        value="CHN"
                        onChange={(e) => {
                          handleLocationFilterArray(e.target.value);
                        }}
                        label="Chennai"
                      />
                      <Checkbox
                        value="BLR"
                        onChange={(e) => {
                          handleLocationFilterArray(e.target.value);
                        }}
                        label="Bangalore"
                      />
                    </Stack>
                  </Accordion.Panel>
                </Accordion.Item>
              </Accordion>
              <Accordion defaultValue="LOB" pl={10}>
                <Accordion.Item key="LOB-KEY" value="LOB">
                  <Accordion.Control>LOB</Accordion.Control>
                  <Accordion.Panel>
                    <Stack>
                      <Checkbox
                        onChange={(e) => {
                          handleLobFilter(e.target.value);
                        }}
                        value="TCOO"
                        label="TCOO"
                      />
                      <Checkbox
                        onChange={(e) => {
                          handleLobFilter(e.target.value);
                        }}
                        value="CCIBT"
                        label="CCIBT"
                      />
                      <Checkbox
                        onChange={(e) => {
                          handleLobFilter(e.target.value);
                        }}
                        value="CLT"
                        label="CLT"
                      />
                      <Checkbox
                        onChange={(e) => {
                          handleLobFilter(e.target.value);
                        }}
                        value="ICS"
                        label="ICS"
                      />
                    </Stack>
                  </Accordion.Panel>
                </Accordion.Item>
              </Accordion>
            </Paper>
          </Grid.Col>
        </Grid>
      )}
    </Container>
  );
}
