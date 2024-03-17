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
  Select,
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

export default function Register() {
  const type = 'register';
  const navigate = useNavigate();
  const { user } = useAuth();
  const { request } = useLoading();

  const form: any = useForm({
    initialValues: {
      email: '',
      name: '',
      password: '',
      confirmPassword: '',
      role: 'client',
    },

    validate: {
      email: (val) => (/^\S+@\S+$/.test(val) ? null : 'Invalid email'),
      password: (val) => (val.length <= 5 ? 'Password should include at least 6 characters' : null),
      confirmPassword: (val) =>
        val.length <= 5
          ? 'Password should include at least 6 characters'
          : val !== form.values.password
            ? 'Passwords do not match'
            : null,
    },
  });

  useEffect(() => {
    if (user) {
      navigate(navLinks.filter((link) => link.user === user.role)[0].link);
    }
  }, [user, navigate]);

  const submitForm = async () => {
    const response = await request(() => registerRequest(form.values));
    if (response.status === 201) {
      notifications.show({
        color: 'green',
        type: 'success',
        message: 'Registration successful',
      });
      navigate('/login');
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
                {type === 'register' && (
                  <TextInput
                    label="Name"
                    data-testid="name-input"
                    placeholder="Your name"
                    value={form.values.name}
                    onChange={(event) => form.setFieldValue('name', event.currentTarget.value)}
                  />
                )}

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
                <PasswordInput
                  required
                  label="Confirm Password"
                  placeholder="********"
                  data-testid="password-input"
                  value={form.values.confirmPassword}
                  onChange={(event) =>
                    form.setFieldValue('confirmPassword', event.currentTarget.value)
                  }
                  error={form.errors.confirmPassword && form.errors.confirmPassword}
                />

                {type === 'register' && (
                  <Select
                    style={{ marginTop: 20, zIndex: 2 }}
                    data={[
                      { label: 'Client', value: 'client' },
                      { label: 'Admin', value: 'admin' },
                    ]}
                    placeholder="Set role"
                    label="Role"
                    classNames={classes}
                    value={form.values.role}
                    onChange={(opted) => {
                      if (opted) {
                        form.setFieldValue('role', opted);
                      }
                    }}
                  />
                )}
              </Stack>

              <Group justify="space-between" mt="xl">
                <Anchor href="/login" type="button" c="dimmed" size="xs">
                  {type === 'register'
                    ? 'Already have an account? Login'
                    : "Don't have an account? Register"}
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
