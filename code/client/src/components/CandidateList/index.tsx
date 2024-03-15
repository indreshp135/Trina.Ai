import {
  Avatar,
  Table,
  Group,
  Text,
  Anchor,
  Container,
  Title,
  Center,
  Progress,
  Tooltip,
} from '@mantine/core';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useLoading } from '@/hooks/useLoading';
import { getCandidatesRequest } from '@/utils/requests';

export default function CandidateList() {
  const navigate = useNavigate();

  const { id } = useParams();
  const { request } = useLoading();

  const [data, setData] = useState([]);

  const getData = async () => {
    if (!id) return;
    const response = await request(() => getCandidatesRequest(id));
    setData(
      response.data.map((item: any) => ({
        id: item.ja_id,
        name: item.candidate.first_name,
        email: item.candidate.email,
        rating: JSON.parse(item.resume_analysis.replace('\n', '').replace('\\"', '"')).analysis
          .rating,
      }))
    );
  };

  useEffect(() => {
    getData();
  }, [id]);

  const rows = data.map((item: any) => (
    <Table.Tr
      key={item.name}
      style={{
        cursor: 'pointer',
      }}
      onClick={() => navigate(`/candidate/${item.id}`)}
    >
      <Table.Td>
        <Group gap="sm">
          <Avatar
            size={30}
            src={`https://ui-avatars.com/api/?background=random&name=${item.name}`}
            radius={30}
          />
          <Text fz="sm" fw={500}>
            {item.name}
          </Text>
        </Group>
      </Table.Td>

      <Table.Td>
        <Anchor component="button" size="sm">
          {item.email}
        </Anchor>
      </Table.Td>

      <Tooltip label={`${item.rating}/10`} position="top" withArrow my={20}>
        <Table.Td>
          <Progress.Root size="sm">
            <Progress.Section
              value={item.rating * 10}
              color={item.rating > 7.5 ? 'teal' : item.rating > 5 ? 'yellow' : 'red'}
            />
          </Progress.Root>
        </Table.Td>
      </Tooltip>
    </Table.Tr>
  ));

  return (
    <Container>
      <Center>
        <Title order={2} style={{ marginBottom: 20 }}>
          Candidates list
        </Title>
      </Center>
      <Table.ScrollContainer minWidth={800}>
        <Table verticalSpacing="sm" striped highlightOnHover withTableBorder>
          <Table.Thead>
            <Table.Tr>
              <Table.Th>Employee</Table.Th>
              <Table.Th>Email</Table.Th>
              <Table.Th>Rating</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>{rows}</Table.Tbody>
        </Table>
      </Table.ScrollContainer>
    </Container>
  );
}
