import { useToggle, upperFirst } from '@mantine/hooks';
import { useForm } from '@mantine/form';
import {
  useEffect,
  //useState
} from 'react';
import {
  TextInput,
  Title,
  Paper,
  Group,
  Button,
  Anchor,
  // Select,
  Stack,
  Container,
  Center,
  PasswordInput,
} from '@mantine/core';
// import { notifications } from '@mantine/notifications';
import { useNavigate } from 'react-router-dom';
// import { getRolesRequest, registerRequest } from '../../utils/requests';
import { DotLottiePlayer } from '@dotlottie/react-player';
import { useAuth } from '../../hooks/useAuth';
// import { useLoading } from '../../hooks/useLoading';
// import { navLinks } from '../../routes/navLinks';
import classes from './style.module.css';

export function Auth() {
  const [type, toggle] = useToggle(['login', 'register']);
  const navigate = useNavigate();
  const { login, user } = useAuth();
  // const { request } = useLoading();
  // const [roles, setRoles] = useState([]);

  // const getAllRoles = async () => {
  //   try {
  //     const response = await request(getRolesRequest);
  //     if (response.status === 200) {
  //       setRoles(response.data);
  //     } else {
  //       notifications.show({
  //         color: 'red',
  //         title: 'Error while fetching data',
  //         message: response.data.message
  //       });
  //     }
  //   } catch (error) {
  //     notifications.show({
  //       color: 'red',
  //       title: 'Error while fetching data',
  //       message: error.response.data
  //         && error.response.data.message ? error.response.data.message : error.message
  //     });
  //   }
  // };

  // useEffect(() => {
  // getAllRoles();
  // }, []);

  const form = useForm({
    initialValues: {
      email: '',
      name: '',
      password: '',
      role: 'User',
    },

    validate: {
      email: (val) => (/^\S+@\S+$/.test(val) ? null : 'Invalid email'),
      password: (val) => (val.length <= 6 ? 'Password should include at least 6 characters' : null),
    },
  });

  useEffect(() => {
    if (user) {
      navigate('/home');
      // navigate(navLinks.filter((link) => link.label === user.tabs[0])[0].link);
    }
  }, [user, navigate]);

  const submitForm = async () => {
    if (type === 'login') {
      login(form.values);
      // } else {
      //   const response = await request(() => registerRequest(
      //     form.values
      //   ));
      //   if (response.status === 201) {
      //     notifications.show({
      //       color: 'green',
      //       type: 'success',
      //       message: 'Registration successful'
      //     });
      //   }
    }
  };

  return (
    <>
      <Container my={60}>
        <Paper radius="md" shadow="md" p="xl" withBorder>
          <Title ta="center" className={classes.title}>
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

          <form onSubmit={form.onSubmit(() => submitForm())}>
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
                placeholder="hello@wellsfargo.com"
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

              {/* {type === 'register' && (
                <Select
                  style={{ marginTop: 20, zIndex: 2 }}
                  data={roles}
                  placeholder="Set role"
                  label="Role"
                  classNames={classes}
                  value={form.values.role}
                  onChange={(opted) => {
                    form.setFieldValue('role', opted);
                  }}
                />
              )} */}
            </Stack>

            <Group justify="space-between" mt="xl">
              <Anchor
                component="button"
                type="button"
                c="dimmed"
                onClick={() => toggle()}
                size="xs"
              >
                {type === 'register'
                  ? 'Already have an account? Login'
                  : "Don't have an account? Register"}
              </Anchor>
              <Button type="submit">{upperFirst(type)}</Button>
            </Group>
          </form>
        </Paper>
      </Container>
    </>
  );
}
