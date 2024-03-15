import { AppShell, useMantineColorScheme, useMantineTheme } from '@mantine/core';
import { HeaderMenu } from '@/components/Header';

export function HeaderPage({ child }: { child: React.ReactNode }) {
  const theme = useMantineTheme();
  const { colorScheme } = useMantineColorScheme();
  return (
    <AppShell header={{ height: 60 }} padding="md">
      <AppShell.Header
        style={{
          position: 'fixed',
        }}
      >
        <HeaderMenu visible opened={false} handler={() => {}} />
      </AppShell.Header>

      <AppShell.Main
        style={{
          backgroundColor: colorScheme === 'dark' ? theme.colors.dark[9] : theme.colors.gray[1],
        }}
      >
        {child}
      </AppShell.Main>
    </AppShell>
  );
}
