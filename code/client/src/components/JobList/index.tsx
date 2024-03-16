import { useState, useEffect } from 'react';
import { ActionIcon, Badge, Center, Container, Group, Title, Tooltip } from '@mantine/core';
import { IconPlus } from '@tabler/icons-react';
import { useNavigate } from 'react-router-dom';
import { useMantineReactTable, MantineReactTable } from 'mantine-react-table';
import { useLoading } from '@/hooks/useLoading';
import {
  getAllClosedJobsRequest,
  getAllInterviewedJobsRequest,
  getAllOpenJobsRequest,
} from '@/utils/requests';

export default function JobList({
  closed,
  client,
  interviewed,
}: {
  closed?: boolean;
  client?: boolean;
  interviewed?: boolean;
}) {
  const { request } = useLoading();

  const [jobs, setJobs] = useState<JobDataType[]>([
    {
      job_id: 0,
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
    }
  };

  const navigate = useNavigate();

  useEffect(() => {
    fetchJobs();
  }, [closed, client, interviewed]);

  const table = useMantineReactTable({
    enableColumnResizing: true,
    enableGrouping: true,
    enableColumnFilterModes: true,
    enableColumnOrdering: true,
    enableFacetedValues: true,
    enablePinning: true,
    paginationDisplayMode: 'pages',
    positionToolbarAlertBanner: 'bottom',
    mantinePaginationProps: {
      radius: 'xl',
      size: 'lg',
    },
    mantineSearchTextInputProps: {
      placeholder: 'Search Jobs',
    },
    mantineTableBodyRowProps: ({ row }) => ({
      onClick: () => navigate(`./${row.original.job_id}`),
      style: {
        cursor: 'pointer',
      },
    }),
    columns: [
      {
        accessorKey: 'title',
        filterVariant: 'autocomplete',
        header: 'Title',
      },
      {
        accessorKey: 'job_code',
        filterVariant: 'text',
        header: 'Job Code',
        enableGrouping: false,
      },
      {
        accessorKey: 'lob',
        filterVariant: 'select',
        header: 'LOB',
      },
      {
        accessorKey: 'location',
        enableColumnFilter: false,
        header: 'Location',
        enableGrouping: false,
        Cell: ({ cell }) => (
          <Group>
            {cell.getValue<string[]>().map((loc) => (
              <Badge key={loc} color="teal" variant="filled">
                {loc}
              </Badge>
            ))}
          </Group>
        ),
      },
      {
        accessorKey: 'created_at',
        filterVariant: 'date',
        header: 'Created At',
        enableColumnFilter: false,
        Cell: ({ cell }) => new Date(cell.getValue<Date>()).toLocaleDateString(),
      },
      {
        accessorKey: 'closing_date',
        filterVariant: 'date-range',
        enableColumnFilter: false,
        Cell: ({ cell }) => new Date(cell.getValue<Date>()).toLocaleDateString(),
        header: 'Closing Date',
      },
      // {
      //   accessorKey: 'description',
      //   enableColumnFilter: false,
      //   enableGlobalFilter: false,
      //   filterVariant: 'text',
      //   enableGrouping: false,
      //   Cell: ({ cell }) => {
      //     const ele = document.createElement('div');
      //     ele.innerHTML = cell.getValue<string>();
      //     return ele.innerText.length > 50 ? `${ele.innerText.slice(0, 50)}...` : ele.innerText;
      //   },
      //   header: 'Description',
      // },
    ],
    data: jobs,
  });

  return (
    <Container size="responsive">
      <Center>
        <Title order={1}>
          {closed ? 'Closed Jobs' : interviewed ? 'Interviewed Jobs' : 'Open Jobs'}
        </Title>
      </Center>
      <Container size="md" p="md">
        <MantineReactTable table={table} />
      </Container>
      {!closed && !client && !interviewed && (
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
      )}
    </Container>
  );
}
