import { Avatar, Text, Group, Paper, Stack, Button, Center, Anchor } from '@mantine/core';
import { IconEdit, IconMapPin2, IconRecharging, IconTrash } from '@tabler/icons-react';
import { useNavigate } from 'react-router-dom';
import { modals } from '@mantine/modals';
import { notifications } from '@mantine/notifications';
import { useState } from 'react';
import classes from './ViewCard.module.css';
import { deleteJobRequest, uploadResumeRequest } from '@/utils/requests';
import { useLoading } from '@/hooks/useLoading';
import UploadResume from './UploadResume';

export function ViewCard({
  id,
  jobCode,
  title,
  location,
  lob,
  apply,
}: {
  id: number | undefined;
  jobCode: string | undefined;
  title: string | undefined;
  location: string[] | undefined;
  lob: string | undefined;
  apply: boolean;
}) {
  const navigate = useNavigate();

  const { request } = useLoading();

  const [file, setFile] = useState<File | null>(null);

  const deleteJob = async () => {
    if (!id) return;
    const response = await request(() => deleteJobRequest(id));
    if (response.status === 200) {
      notifications.show({ message: 'Job deleted successfully', color: 'teal' });
    }
    navigate('/jobs');
  };

  const openDeleteModal = () =>
    modals.openConfirmModal({
      title: 'Please confirm your action',
      centered: true,
      children: (
        <Text size="sm">
          Are you sure you want to delete this job? This action is irreversible and will remove the
          job from the system.
        </Text>
      ),
      labels: { confirm: 'Delete', cancel: 'Cancel' },
      onConfirm: () => deleteJob(),
    });

  const openUploadModal = () =>
    modals.open({
      title: 'Upload Resume',
      children: <UploadResume setFile={setFile} />,
    });

  return (
    <Paper shadow="sm" radius="md" withBorder p="xl">
      <Group justify="space-between">
        <Group wrap="nowrap">
          <Avatar
            src={`https://ui-avatars.com/api/?background=random&name=${jobCode}`}
            size={94}
            radius="md"
          />
          <div>
            <Text fz="xs" tt="uppercase" fw={700} c="dimmed">
              {title}
            </Text>

            <Text fz="lg" fw={500} className={classes.name}>
              {jobCode}
            </Text>

            <Group wrap="nowrap" gap={10} mt={3}>
              <IconMapPin2 stroke={1.5} size="1rem" className={classes.icon} />
              <Text fz="xs" c="dimmed">
                {location && location.join(', ')}
              </Text>
            </Group>

            <Group wrap="nowrap" gap={10} mt={5}>
              <IconRecharging stroke={1.5} size="1rem" className={classes.icon} />
              <Text fz="xs" c="dimmed">
                {lob}
              </Text>
            </Group>
          </div>
        </Group>
        <Center>
          <Stack gap="md" justify="space-around" align="stretch">
            {apply ? (
              <>
                {file && (
                  <Anchor href={URL.createObjectURL(file)} download target="_blank">
                    Check your resume
                  </Anchor>
                )}
                <Button
                  onClick={openUploadModal}
                  variant="light"
                  color="blue"
                  justify="space-between"
                >
                  {file ? 'Change resume' : 'Upload resume'}
                </Button>
                {file && (
                  <Button
                    onClick={async () => {
                      const formData = new FormData();
                      formData.append('file_uploaded', file, file.name);
                      formData.append('job_id', id?.toString() || '');
                      const response = await request(() => uploadResumeRequest(formData));
                      if (response.status === 200) {
                        notifications.show({
                          message: 'Resume submitted successfully',
                          color: 'green',
                        });
                      }
                      navigate('/search-jobs');
                    }}
                    color="green"
                    justify="space-between"
                  >
                    Submit Resume
                  </Button>
                )}
              </>
            ) : (
              <>
                <Button
                  variant="light"
                  color="yellow"
                  justify="space-between"
                  rightSection={<IconEdit size={14} />}
                  onClick={() => navigate(`/edit-job/${id}`)}
                >
                  Edit
                </Button>
                <Button
                  variant="light"
                  color="red"
                  justify="space-between"
                  rightSection={<IconTrash size={14} />}
                  onClick={openDeleteModal}
                >
                  Delete
                </Button>
              </>
            )}
          </Stack>
        </Center>
      </Group>
    </Paper>
  );
}
