import { AppShell } from '@mantine/core';
import { HeaderMenu } from '@/components/Header';
import { InterviewInstructions } from '@/components/InterviewDisclaimer';

export function InterviewPage() {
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
        <InterviewInstructions />
      </AppShell.Main>
    </AppShell>
  );
}
