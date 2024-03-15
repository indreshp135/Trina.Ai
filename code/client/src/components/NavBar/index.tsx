import { useState, useEffect } from 'react';
import { UnstyledButton, ActionIcon, useMantineColorScheme, Center } from '@mantine/core';
import { IconLogout, IconSun, IconMoonStars } from '@tabler/icons-react';
import {
  // Link,
  useLocation,
  useNavigate,
} from 'react-router-dom';
import PropTypes from 'prop-types';
import { useAuth } from '../../hooks/useAuth';
import { navLinks } from '../../routes/navLinks';
import { UserInfo } from './UserInfo';
import classes from './style.module.css';

export function NavbarMenu({ opened, toggle }: { opened: boolean; toggle: () => void }) {
  const location = useLocation();
  const [active, setActive] = useState('');

  const { colorScheme, toggleColorScheme } = useMantineColorScheme();

  const { logout, user } = useAuth();

  useEffect(() => {
    setActive(location.pathname);
  }, [location]);

  const navigate = useNavigate();

  const links = navLinks
    .filter((item) => user && user.role === item.user)
    .map((item) => (
      // const links = navLinks.map((item) => (
      <a
        className={classes.link}
        data-active={item.link === active || undefined}
        href={item.link}
        key={item.label}
        onClick={(event) => {
          event.preventDefault();
          navigate(item.link);
          setActive(item.link);
          if (opened) toggle();
        }}
      >
        <item.icon className={classes.linkIcon} stroke={1.5} />
        <span>{item.label}</span>
      </a>
    ));

  return (
    <>
      <div className={classes.navbarMain}>{links}</div>
      {opened && (
        <Center>
          <ActionIcon
            name="color scheme"
            onClick={() => toggleColorScheme()}
            size="lg"
            style={{
              backgroundColor:
                colorScheme === 'dark'
                  ? 'var(--mantine-color-dark-6)'
                  : 'var(--mantine-color-gray-0)',
              color:
                colorScheme === 'dark'
                  ? 'var(--mantine-color-yellow-4)'
                  : 'var(--mantine-color-blue-6)',
            }}
          >
            {colorScheme !== 'dark' ? <IconSun size={18} /> : <IconMoonStars size={18} />}
          </ActionIcon>
        </Center>
      )}

      <div className={classes.footer}>
        {user && <UserInfo name={user.name} email={user.email} position={user.role} />}
        <UnstyledButton className={classes.link} onClick={logout}>
          <IconLogout className={classes.linkIcon} stroke={1.5} />
          <span>Logout</span>
        </UnstyledButton>
      </div>
    </>
  );
}

NavbarMenu.propTypes = {
  opened: PropTypes.bool.isRequired,
  toggle: PropTypes.func.isRequired,
};
