import { UnstyledButton, Group, Avatar, Text } from '@mantine/core';
import PropTypes from 'prop-types';
import classes from './style.module.css';

export function UserInfo({
  name,
  email,
  position,
}: {
  name: string;
  email: string;
  position: string;
}) {
  return (
    <UnstyledButton className={classes.user}>
      <Group>
        <Avatar
          src={`https://ui-avatars.com/api/?background=random&name=${name}`}
          radius="xl"
          size={40}
        />

        <div style={{ flex: 1 }}>
          <Text size="xs" style={{ textTransform: 'uppercase' }} c="dimmed">
            {position}
          </Text>
          <Text size="sm">{name}</Text>

          <Text c="dimmed" size="xs">
            {email}
          </Text>
        </div>
      </Group>
    </UnstyledButton>
  );
}

UserInfo.propTypes = {
  name: PropTypes.string.isRequired,
  email: PropTypes.string.isRequired,
  position: PropTypes.string.isRequired,
};
