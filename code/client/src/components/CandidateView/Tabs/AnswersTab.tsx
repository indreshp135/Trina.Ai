import { Stack, Title, Group, Card, Text } from '@mantine/core';
import { ROOT_BACKEND_URL as BACKEND_URL } from '@/config';

export function AnswerCard({ video }: { video: AnswerDataType }) {
  return (
    <Card withBorder padding="lg" radius="md" mih={400} maw={360}>
      <Card.Section mb="sm">
        <video height={200} width={360} src={BACKEND_URL + video.url}>
          <track kind="captions" srcLang="en" label="English" />
        </video>
      </Card.Section>

      <Text fw={400} mt="xs" c="dimmed">
        {video.question_text}
      </Text>
      <Text fw={700} mt="xs">
        {video.answer_text}
      </Text>
    </Card>
  );
}

export default function AnswersTab({ answers }: { answers: AnswerDataType[] }) {
  return (
    <Stack gap="md" m="md" justify="center">
      <Title order={3}>Interview Videos</Title>
      <Group justify="space-around" gap="md">
        {answers.map((answer) => (
          <AnswerCard video={answer} />
        ))}
      </Group>
    </Stack>
  );
}
