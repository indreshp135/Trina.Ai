import React from 'react';
import { Container, Title, Button, Group, Text } from '@mantine/core';
import { useNavigate } from 'react-router-dom';
import { DotLottiePlayer } from '@dotlottie/react-player';
import classes from './TopLanding.module.css';

export default function TopLanding() {
  const navigate = useNavigate();
  return (
    <div>
      <Container>
        <div className={classes.inner}>
          <div className={classes.content}>
            <Title className={classes.title}>
              <span className={classes.highlight}>Hire Smarter</span>: Resume Filter Made Easy.
            </Title>
            <Text c="dimmed" mt="md">
              Optimize your hiring process by effortlessly filtering resumes for smarter recruitment
              decisions.
            </Text>
            <Group mt={30}>
              <Button
                radius="xl"
                size="md"
                className={classes.control}
                onClick={() => navigate('/login')}
              >
                Login to get started
              </Button>
            </Group>
          </div>
          <div className={classes.image}>
            <DotLottiePlayer
              autoplay
              loop
              src="https://lottie.host/bf699f94-1b00-4ca0-8ea1-0c5c550372e4/ugP0p39PB3.lottie"
            />
          </div>
        </div>
      </Container>
    </div>
  );
}
