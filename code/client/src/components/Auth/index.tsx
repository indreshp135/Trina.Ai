import { upperFirst } from '@mantine/hooks';
import { useForm } from '@mantine/form';
import { useEffect } from 'react';
import {
  TextInput,
  Title,
  Paper,
  Group,
  Button,
  Anchor,
  Stack,
  Container,
  Center,
  PasswordInput,
} from '@mantine/core';
import { notifications } from '@mantine/notifications';
import { useNavigate } from 'react-router-dom';
import { DotLottiePlayer } from '@dotlottie/react-player';
import { registerRequest } from '../../utils/requests';
import { useAuth } from '../../hooks/useAuth';
import { useLoading } from '../../hooks/useLoading';
import { navLinks } from '../../routes/navLinks';
import classes from './style.module.css';

export default function Auth() {
  const type = 'login';
  const navigate = useNavigate();
  const { login, user } = useAuth();
  const { request } = useLoading();

  const form = useForm({
    initialValues: {
      email: '',
      name: '',
      password: '',
      role: 'client',
    },

    validate: {
      email: (val) => (/^\S+@\S+$/.test(val) ? null : 'Invalid email'),
      password: (val) => (val.length <= 5 ? 'Password should include at least 6 characters' : null),
    },
  });

  useEffect(() => {
    if (user) {
      navigate(navLinks.filter((link) => link.user === user.role)[0].link);
    }
  }, [user, navigate]);

  const submitForm = async () => {
    if (type === 'login') {
      login(form.values);
    } else {
      const response = await request(() => registerRequest(form.values));
      if (response.status === 201) {
        notifications.show({
          color: 'green',
          type: 'success',
          message: 'Registration successful',
        });
      }
    }
  };

  return (
    <>
      <Container my={60}>
        <Paper radius="md" shadow="md" p="xl" withBorder>
          <div className={classes['paper-parent']}>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 20,
              }}
            >
              <Title ta="left" fw={300} className={classes.title}>
                {type.toLocaleUpperCase()}
              </Title>

              <Center>
                <DotLottiePlayer
                  autoplay
                  loop
                  src="https://lottie.host/820a6a1b-57aa-4163-87d8-9eb331ea7c0d/a5iS4jVDGo.lottie"
                  style={{ width: 200 }}
                />
              </Center>
            </div>
            <form
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-evenly',
              }}
              onSubmit={form.onSubmit(() => submitForm())}
            >
              <Stack>
                <TextInput
                  required
                  label="Email"
                  placeholder="hello@gmail.com"
                  value={form.values.email}
                  onChange={(event) => form.setFieldValue('email', event.currentTarget.value)}
                  error={form.errors.email && 'Invalid email'}
                />

                <PasswordInput
                  required
                  label="Password"
                  placeholder="********"
                  data-testid="password-input"
                  value={form.values.password}
                  onChange={(event) => form.setFieldValue('password', event.currentTarget.value)}
                  error={form.errors.password && 'Password should include at least 6 characters'}
                />
              </Stack>

              <Group justify="space-between" mt="xl">
                <Anchor href="/register" type="button" c="dimmed" size="xs">
                  {" Don't have an account? Register"}
                </Anchor>
                <Button type="submit">{upperFirst(type)}</Button>
              </Group>
            </form>
          </div>
        </Paper>
      </Container>
    </>
  );
}
