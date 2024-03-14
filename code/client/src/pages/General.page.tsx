import { AppShell, ScrollArea, useMantineTheme } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { HeaderMenu } from '@/components/Header';
import { NavbarMenu } from '@/components/NavBar';

export function GeneralPageContainer({ child }: { child: React.ReactNode }) {
  const [opened, { toggle }] = useDisclosure(false);
  const theme = useMantineTheme();
  return (
    <AppShell
      header={{ height: 60 }}
      navbar={{ width: 300, breakpoint: 'sm', collapsed: { mobile: !opened } }}
      padding="md"
    >
      <AppShell.Header
        style={{
          position: 'fixed',
        }}
      >
        <HeaderMenu opened={opened} handler={toggle} visible />
      </AppShell.Header>

      <AppShell.Navbar
        style={{
          padding: theme.spacing.md,
        }}
      >
        <NavbarMenu toggle={toggle} opened={opened} />
      </AppShell.Navbar>

      <AppShell.Main>
        <ScrollArea style={{ height: window.innerHeight - 120 }}>{child}</ScrollArea>
      </AppShell.Main>
    </AppShell>
  );
}
