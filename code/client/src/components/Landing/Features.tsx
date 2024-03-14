import {
  Badge,
  Group,
  Title,
  Text,
  Card,
  SimpleGrid,
  Container,
  rem,
  useMantineTheme,
} from '@mantine/core';
import { IconGauge, IconCookie, IconChessBishop } from '@tabler/icons-react';
import classes from './Features.module.css';

const mockdata = [
  {
    title: 'Semantic Understanding',
    description:
      'GPT comprehends job descriptions and resumes, ensuring accurate skill and experience matching.',
    icon: IconGauge,
  },
  {
    title: 'Bias Reduction',
    description:
      'Eliminates discrimination, fostering fair selection based solely on qualifications.',
    icon: IconChessBishop,
  },
  {
    title: 'Efficiency Boost',
    description:
      'Automates screening, swiftly identifying top candidates and optimizing recruiter productivity.',
    icon: IconCookie,
  },
];

export default function Features() {
  const theme = useMantineTheme();
  const features = mockdata.map((feature) => (
    <Card key={feature.title} shadow="md" radius="md" className={classes.card} padding="xl">
      <feature.icon
        style={{ width: rem(50), height: rem(50) }}
        stroke={2}
        color={theme.colors.blue[6]}
      />
      <Text fz="lg" fw={500} className={classes.cardTitle} mt="md">
        {feature.title}
      </Text>
      <Text fz="sm" c="dimmed" mt="sm">
        {feature.description}
      </Text>
    </Card>
  ));

  return (
    <Container size="lg" py="xl">
      <Group justify="center">
        <Badge variant="filled" size="lg">
          Smart in every way
        </Badge>
      </Group>

      <Title order={2} className={classes.title} ta="center" mt="sm">
        Efficient, unbiased resume matching powered by GPT: smarter hiring, faster results.
      </Title>

      <Text c="dimmed" className={classes.description} ta="center" mt="md">
        GPT-powered resume filtering matches candidates with job descriptions by understanding
        semantics, reducing bias, and increasing efficiency, resulting in accurate and fair
        candidate selection while saving time for recruiters.
      </Text>

      <SimpleGrid cols={{ base: 1, md: 3 }} spacing="xl" mt={50}>
        {features}
      </SimpleGrid>
    </Container>
  );
}
