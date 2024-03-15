import { useRef } from 'react';
import {
  Text,
  Group,
  Button,
  rem,
  useMantineTheme,
  Paper,
  useMantineColorScheme,
} from '@mantine/core';
import { Dropzone, MIME_TYPES } from '@mantine/dropzone';
import { IconCloudUpload, IconX, IconDownload } from '@tabler/icons-react';
import { modals } from '@mantine/modals';
import classes from './style.module.css';

export default function UploadResume({ setFile }: { setFile: (file: File | null) => void }) {
  const theme = useMantineTheme();
  const openRef = useRef<() => void>(null);
  const { colorScheme } = useMantineColorScheme();

  return (
    <Paper
      p="md"
      className={classes.wrapper}
      m="md"
      radius="md"
      style={{
        backgroundColor: colorScheme === 'dark' ? theme.colors.dark[6] : theme.colors.gray[2],
      }}
    >
      <Dropzone
        openRef={openRef}
        onDrop={(files) => {
          setFile(files[0]);
          modals.closeAll();
        }}
        className={classes.dropzone}
        radius="md"
        accept={[MIME_TYPES.pdf, MIME_TYPES.doc, MIME_TYPES.docx]}
        maxSize={30 * 1024 ** 2}
        maxFiles={1}
      >
        <div style={{ pointerEvents: 'none' }}>
          <Group justify="center">
            <Dropzone.Accept>
              <IconDownload
                style={{ width: rem(50), height: rem(50) }}
                color={theme.colors.blue[6]}
                stroke={1.5}
              />
            </Dropzone.Accept>
            <Dropzone.Reject>
              <IconX
                style={{ width: rem(50), height: rem(50) }}
                color={theme.colors.red[6]}
                stroke={1.5}
              />
            </Dropzone.Reject>
            <Dropzone.Idle>
              <IconCloudUpload style={{ width: rem(50), height: rem(50) }} stroke={1.5} />
            </Dropzone.Idle>
          </Group>

          <Text ta="center" fw={700} fz="lg" mt="xl">
            <Dropzone.Accept>Drop files here</Dropzone.Accept>
            <Dropzone.Reject>Pdf file less than 30mb</Dropzone.Reject>
            <Dropzone.Idle>Upload resume</Dropzone.Idle>
          </Text>
          <Text ta="center" fz="sm" mt="xs" c="dimmed">
            Drag&apos;n&apos;drop files here to upload. We can accept only <i>.pdf</i> and{' '}
            <i>.doc</i> files that are less than 30mb in size.
          </Text>
        </div>
      </Dropzone>

      <Button className={classes.control} size="md" radius="xl" onClick={() => openRef.current?.()}>
        Select files
      </Button>
    </Paper>
  );
}
