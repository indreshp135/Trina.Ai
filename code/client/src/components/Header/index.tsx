import {
  Container,
  Group,
  UnstyledButton,
  Text,
  Center,
  useMantineColorScheme,
  Burger,
  useMantineTheme,
  // Transition
} from '@mantine/core';
import { IconMoon, IconSun } from '@tabler/icons-react';
import PropTypes from 'prop-types';
import { useLocation, useNavigate } from 'react-router-dom';
import logo from './logo.png';
import logoLight from './logo-light.png';
import classes from './style.module.css';

export function HeaderMenu({
  opened: open,
  handler,
  visible,
}: {
  opened: boolean;
  handler: () => void;
  visible: boolean;
}) {
  const { colorScheme, toggleColorScheme } = useMantineColorScheme();
  const Icon = colorScheme === 'dark' ? IconMoon : IconSun;
  const navigate = useNavigate();

  const theme = useMantineTheme();

  const BurgerMenu = () => (
    <Burger
      opened={open}
      onClick={() => handler()}
      size="sm"
      color={theme.colors.gray[6]}
      hiddenFrom="sm"
      ms="xl"
    />
  );

  const items = (
    <UnstyledButton
      aria-label="Toggle theme"
      className={classes.control}
      onClick={() => toggleColorScheme()}
    >
      <Text size="sm" className={classes.value}>
        {colorScheme === 'dark' ? 'Dark Theme' : 'Light Theme'}
      </Text>

      <Center className={classes.iconWrapper}>
        <Icon size={18} stroke={1.5} />
      </Center>
    </UnstyledButton>
  );

  const location = useLocation();

  return (
    <Container className={classes.header}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: theme.spacing.md,
        }}
      >
        {location.pathname !== '/' &&
          location.pathname !== '/auth' &&
          location.pathname !== '/register' && <BurgerMenu />}
        <UnstyledButton className={classes.flexer} onClick={() => navigate('/')}>
          <img src={colorScheme === 'dark' ? logo : logoLight} alt="logo" height={40} />
        </UnstyledButton>
      </div>
      {visible && (
        <Group gap={5} className={classes.links}>
          {items}
        </Group>
      )}
    </Container>
  );
}

HeaderMenu.propTypes = {
  opened: PropTypes.bool.isRequired,
  handler: PropTypes.func.isRequired,
  visible: PropTypes.bool.isRequired,
};
