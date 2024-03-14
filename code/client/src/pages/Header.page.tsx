import { AppShell } from '@mantine/core';
import { HeaderMenu } from '@/components/Header';

export function HeaderPage({ child }: { child: React.ReactNode }) {
  return (
    <AppShell header={{ height: 60 }} padding="md">
      <AppShell.Header
        style={{
          position: 'fixed',
        }}
      >
        <HeaderMenu visible opened={false} handler={() => {}} />
      </AppShell.Header>

      <AppShell.Main>{child}</AppShell.Main>
    </AppShell>
  );
}
