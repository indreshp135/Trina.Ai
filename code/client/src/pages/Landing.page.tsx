import { AppShell } from '@mantine/core';
import { HeaderMenu } from '@/components/Header';
import { TopLanding } from '@/components/Landing/TopLanding';
import { Features } from '@/components/Landing/Features';
import { FAQ } from '@/components/Landing/FAQ';

export function LandingPageContainer() {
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
        <TopLanding />
        <Features />
        <FAQ />
      </AppShell.Main>
    </AppShell>
  );
}
