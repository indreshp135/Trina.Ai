import '@mantine/core/styles.css';
import { MantineProvider } from '@mantine/core';
import { Notifications } from '@mantine/notifications';
import { ModalsProvider } from '@mantine/modals';
import { theme } from './utils/theme';
import { LoadingProvider } from './hooks/useLoading';
import { Routers } from './routes';
import '@mantine/notifications/styles.css';
import '@mantine/tiptap/styles.css';
import 'mantine-react-table/styles.css';
import '@mantine/dates/styles.css';
import '@dotlottie/react-player/dist/index.css';

export default function App() {
  return (
    <MantineProvider theme={theme}>
      <Notifications />
      <ModalsProvider>
        <LoadingProvider>
          <Routers />
        </LoadingProvider>
      </ModalsProvider>
    </MantineProvider>
  );
}
