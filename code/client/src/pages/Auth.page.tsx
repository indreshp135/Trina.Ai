import { AppShell } from '@mantine/core';
import { HeaderMenu } from '@/components/Header';
import { Auth } from '@/components/Auth';

export function AuthPageContainer() {
  return (
    <AppShell header={{ height: 60 }} padding="md">
      <AppShell.Header
        style={{
          position: 'fixed',
        }}
      >
        <HeaderMenu visible opened={false} handler={() => {}} />
      </AppShell.Header>

      <AppShell.Main>
        <Auth />
      </AppShell.Main>
    </AppShell>
  );
}
