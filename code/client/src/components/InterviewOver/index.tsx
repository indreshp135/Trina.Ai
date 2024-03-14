import { Center, Container, Paper, Text } from '@mantine/core';
import { Player } from '@lottiefiles/react-lottie-player';
import lottie from './lottie.json';

export default function InterviewOver() {
  return (
    <Container>
      <Center h="calc(100vh - 60)">
        <Paper shadow="xs" p="xl" radius="lg">
          <Player
            autoplay
            loop
            src={lottie}
            style={
              {
                width: '500px',
                height: '500px',
              } as React.CSSProperties
            }
          />
          <Text ta="center" fw={700} mt="xl" size="xl">
            Your Interview is over.
          </Text>
          <Text ta="center" mb="xl" size="lg">
            Thank you for your time. We will get back to you soon.
          </Text>
        </Paper>
      </Center>
    </Container>
  );
}
