import {
  Avatar,
  Table,
  Group,
  Text,
  Anchor,
  rem,
  Rating,
  Container,
  Title,
  Center,
} from '@mantine/core';
import {
  IconMoodCry,
  IconMoodSad,
  IconMoodSmile,
  IconMoodHappy,
  IconMoodCrazyHappy,
} from '@tabler/icons-react';
import { useNavigate } from 'react-router-dom';

const getIconStyle = (color?: string) => ({
  width: rem(24),
  height: rem(24),
  color: color ? `var(--mantine-color-${color}-7)` : undefined,
});

const data = [
  {
    name: 'Robert Wolfkisser',
    rating: 4.5,
    email: 'rob_wolf@gmail.com',
    phone: '+44 (452) 886 09 12',
  },
  {
    name: 'Jill Jailbreaker',
    rating: 7.8,
    email: 'jj@breaker.com',
    phone: '+44 (934) 777 12 76',
  },
  {
    name: 'Henry Silkeater',
    rating: 6.2,
    email: 'henry@silkeater.io',
    phone: '+44 (901) 384 88 34',
  },
  {
    name: 'Bill Horsefighter',
    rating: 8.3,
    email: 'bhorsefighter@gmail.com',
    phone: '+44 (667) 341 45 22',
  },
  {
    name: 'Jeremy Footviewer',
    rating: 5.4,
    email: 'jeremy@foot.dev',
    phone: '+44 (881) 245 65 65',
  },
];

export default function CandidateList() {
  const getEmptyIcon = (value: number) => {
    const iconStyle = getIconStyle();

    switch (value) {
      case 1:
        return <IconMoodCry style={iconStyle} />;
      case 2:
        return <IconMoodSad style={iconStyle} />;
      case 3:
        return <IconMoodSmile style={iconStyle} />;
      case 4:
        return <IconMoodHappy style={iconStyle} />;
      case 5:
        return <IconMoodCrazyHappy style={iconStyle} />;
      default:
        return null;
    }
  };

  const getFullIcon = (value: number) => {
    switch (value) {
      case 1:
        return <IconMoodCry style={getIconStyle('red')} />;
      case 2:
        return <IconMoodSad style={getIconStyle('orange')} />;
      case 3:
        return <IconMoodSmile style={getIconStyle('yellow')} />;
      case 4:
        return <IconMoodHappy style={getIconStyle('lime')} />;
      case 5:
        return <IconMoodCrazyHappy style={getIconStyle('green')} />;
      default:
        return null;
    }
  };

  const navigate = useNavigate();

  const rows = data.map((item) => (
    <Table.Tr
      key={item.name}
      style={{
        cursor: 'pointer',
      }}
      onClick={() => navigate('/candidate')}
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
        <Rating
          readOnly
          value={item.rating / 2}
          emptySymbol={getEmptyIcon}
          fullSymbol={getFullIcon}
          size={20}
          highlightSelectedOnly
        />
      </Table.Td>
      <Table.Td>
        <Anchor component="button" size="sm">
          {item.email}
        </Anchor>
      </Table.Td>
      <Table.Td>
        <Text fz="sm">{item.phone}</Text>
      </Table.Td>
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
              <Table.Th>Rating</Table.Th>
              <Table.Th>Email</Table.Th>
              <Table.Th>Phone</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>{rows}</Table.Tbody>
        </Table>
      </Table.ScrollContainer>
    </Container>
  );
}
