import { useState, useEffect } from 'react';
import { ActionIcon, Badge, Center, Container, Group, Title, Tooltip } from '@mantine/core';
import { IconPlus } from '@tabler/icons-react';
import { useNavigate } from 'react-router-dom';
import {
  DataGrid,
  stringFilterFn,
  highlightFilterValue,
  numberFilterFn,
  dateFilterFn,
} from 'mantine-data-grid';
import { useLoading } from '@/hooks/useLoading';
import { getAllClosedJobsRequest, getAllOpenJobsRequest } from '@/utils/requests';

export default function JobList({ closed }: { closed?: boolean }) {
  const { request } = useLoading();

  const [jobs, setJobs] = useState<JobDataType[]>([]);

  const fetchJobs = async () => {
    const response = await request(closed ? getAllClosedJobsRequest : getAllOpenJobsRequest);
    if (response.status === 200) {
      setJobs(response.data);
    }
  };

  const navigate = useNavigate();

  useEffect(() => {
    fetchJobs();
  }, [closed]);

  return (
    <Container size="responsive">
      <Center>
        <Title order={1}>{closed ? 'Closed Jobs' : 'Open Jobs'}</Title>
      </Center>
      <Container size="md" p="md">
        <DataGrid
          data={jobs}
          striped
          highlightOnHover
          withGlobalFilter
          withPagination
          withColumnFilters
          withSorting
          withColumnResizing
          onRow={(row) => ({
            onClick: () => navigate(`/job/${row.getAllCells()[0].getValue<number>()}`),
          })}
          columns={[
            {
              size: 90,
              accessorKey: 'job_id',
              filterFn: numberFilterFn,
              header: 'ID',
            },
            {
              accessorKey: 'title',
              filterFn: stringFilterFn,
              cell: highlightFilterValue,
              header: 'Title',
            },
            {
              accessorKey: 'job_code',
              filterFn: stringFilterFn,
              cell: highlightFilterValue,
              header: 'Job Code',
            },
            {
              accessorKey: 'lob',
              size: 100,
              filterFn: stringFilterFn,
              cell: highlightFilterValue,
              header: 'LOB',
            },
            {
              accessorKey: 'location',
              filterFn: stringFilterFn,
              cell: (cell) => (
                <Group>
                  {cell.getValue<string[]>().map((loc) => (
                    <Badge key={loc} variant="outline" color="teal" radius="xl">
                      {loc}
                    </Badge>
                  ))}
                </Group>
              ),
              header: 'Location',
            },
            {
              accessorKey: 'created_at',
              filterFn: dateFilterFn,
              cell: (cell) =>
                new Date(cell.getValue<Date>()).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                }),

              header: 'Created At',
            },
            {
              accessorKey: 'closing_date',
              filterFn: dateFilterFn,
              cell: (cell) =>
                new Date(cell.getValue<Date>()).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                }),
              header: 'Closing Date',
            },
            {
              accessorKey: 'description',
              size: 300,
              filterFn: stringFilterFn,
              cell: (cell) => {
                const ele = document.createElement('div');
                ele.innerHTML = cell.getValue<string>();
                return ele.innerText;
              },
              header: 'Description',
            },
          ]}
        />
      </Container>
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
