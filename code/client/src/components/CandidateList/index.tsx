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

export default function CandidateList({ interviewed }: { interviewed?: boolean }) {
  const navigate = useNavigate();

  const { id } = useParams();
  const { request } = useLoading();

  const [data, setData] = useState([]);

  const getData = async () => {
    if (!id) return;
    const response = await request(() => getCandidatesRequest(id));

    setData(
      response.data.map((item: any) => {
        if (interviewed) {
          return {
            id: item.ja_id,
            name: item.candidate.first_name,
            email: item.candidate.email,
            resume_rating: JSON.parse(item.resume_analysis.replace('\n', '').replace('\\"', '"'))
              .analysis.rating,
            technicalKnowledgeRating: JSON.parse(
              item.answer_analysis.replace('\n', '').replace('\\"', '"')
            ).analysis.technicalKnowledgeRating,
            communicationSkillsRating: JSON.parse(
              item.answer_analysis.replace('\n', '').replace('\\"', '"')
            ).analysis.communicationSkillsRating,
            confidenceRating: JSON.parse(item.answer_analysis.replace('\n', '').replace('\\"', '"'))
              .analysis.confidenceRating,
            responsibilityRating: JSON.parse(
              item.answer_analysis.replace('\n', '').replace('\\"', '"')
            ).analysis.responsibilityRating,
          };
        }
        return {
          id: item.ja_id,
          name: item.candidate.first_name,
          email: item.candidate.email,
          resume_rating: JSON.parse(item.resume_analysis.replace('\n', '').replace('\\"', '"'))
            .analysis.rating,
        };
      })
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
      onClick={() =>
        !interviewed
          ? navigate(`/candidate/${item.id}`)
          : navigate(`/interviewed-candidate/${item.id}`)
      }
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

      <Tooltip label={`${item.resume_rating}/10`} position="top" withArrow my={20}>
        <Table.Td>
          <Text c={item.resume_rating > 7.5 ? 'teal' : item.resume_rating > 5 ? 'yellow' : 'red'}>
            {item.resume_rating} / 10
          </Text>
        </Table.Td>
      </Tooltip>

      {interviewed && (
        <>
          <Tooltip label={`${item.technicalKnowledgeRating}/10`} position="top" withArrow my={20}>
            <Table.Td>
              <Progress.Root size="sm">
                <Progress.Section
                  value={item.technicalKnowledgeRating * 10}
                  color={
                    item.technicalKnowledgeRating > 7.5
                      ? 'teal'
                      : item.technicalKnowledgeRating > 5
                        ? 'yellow'
                        : 'red'
                  }
                />
              </Progress.Root>
            </Table.Td>
          </Tooltip>

          <Tooltip label={`${item.communicationSkillsRating}/10`} position="top" withArrow my={20}>
            <Table.Td>
              <Progress.Root size="sm">
                <Progress.Section
                  value={item.communicationSkillsRating * 10}
                  color={
                    item.communicationSkillsRating > 7.5
                      ? 'teal'
                      : item.communicationSkillsRating > 5
                        ? 'yellow'
                        : 'red'
                  }
                />
              </Progress.Root>
            </Table.Td>
          </Tooltip>

          <Tooltip label={`${item.confidenceRating}/10`} position="top" withArrow my={20}>
            <Table.Td>
              <Progress.Root size="sm">
                <Progress.Section
                  value={item.confidenceRating * 10}
                  color={
                    item.confidenceRating > 7.5
                      ? 'teal'
                      : item.confidenceRating > 5
                        ? 'yellow'
                        : 'red'
                  }
                />
              </Progress.Root>
            </Table.Td>
          </Tooltip>

          <Tooltip label={`${item.responsibilityRating}/10`} position="top" withArrow my={20}>
            <Table.Td>
              <Progress.Root size="sm">
                <Progress.Section
                  value={item.responsibilityRating * 10}
                  color={
                    item.responsibilityRating > 7.5
                      ? 'teal'
                      : item.responsibilityRating > 5
                        ? 'yellow'
                        : 'red'
                  }
                />
              </Progress.Root>
            </Table.Td>
          </Tooltip>
        </>
      )}
    </Table.Tr>
  ));

  return (
    <Container size="xl">
      <Center>
        <Title order={2} style={{ marginBottom: 20 }}>
          Candidates list
        </Title>
      </Center>
      <Table.ScrollContainer minWidth={800}>
        <Table verticalSpacing="sm" striped highlightOnHover withRowBorders withTableBorder>
          <Table.Thead>
            <Table.Tr>
              <Table.Th>Employee</Table.Th>
              <Table.Th>Email</Table.Th>
              <Table.Th>Resume Rating</Table.Th>
              {interviewed && (
                <>
                  <Table.Th>Technical Knowledge</Table.Th>
                  <Table.Th>Communication Skills</Table.Th>
                  <Table.Th>Confidence</Table.Th>
                  <Table.Th>Responsibility</Table.Th>
                </>
              )}
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>{rows}</Table.Tbody>
        </Table>
      </Table.ScrollContainer>
    </Container>
  );
}
