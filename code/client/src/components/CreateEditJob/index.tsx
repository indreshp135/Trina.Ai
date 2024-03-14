import {
  Fieldset,
  TextInput,
  Container,
  Center,
  Title,
  Select,
  MultiSelect,
  Button,
  rem,
} from '@mantine/core';
import '@mantine/dates/styles.css';
import { useForm } from '@mantine/form';
import { notifications } from '@mantine/notifications';
import { useParams, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { DatePickerInput } from '@mantine/dates';
import { IconCalendar } from '@tabler/icons-react';
import { RTE } from './RTE';
import { createJobRequest, getJobRequest, updateJobRequest } from '@/utils/requests';
import { useLoading } from '@/hooks/useLoading';

export default function CreateEditJob() {
  const { id } = useParams();

  const form = useForm({
    initialValues: {
      title: '',
      lob: '',
      location: [],
      description: '',
      closingDate: new Date(),
    },
    validate: {
      title: (val) => (val.length <= 3 ? 'Title should include at least 3 characters' : null),
      lob: (val) => (val === '' ? 'Line of business is required' : null),
      description: (val) =>
        val.length <= 3 ? 'Description should include at least 3 characters' : null,
    },
  });

  const { request } = useLoading();

  const getJob = async () => {
    if (!id) return;
    const response = await request(() => getJobRequest(id));
    if (response.status === 200) {
      form.setValues(response.data);
    }
  };

  useEffect(() => {
    getJob();
  }, [id]);

  const navigate = useNavigate();

  const handleSubmit = async () => {
    if (form.isValid()) {
      if (id) {
        const response = await request(() =>
          updateJobRequest(id, {
            ...form.values,
            closing_date: `${form.values.closingDate.getFullYear()}-${form.values.closingDate.getMonth() + 1}-${form.values.closingDate.getDate()}`,
          })
        );
        if (response.status === 200) {
          notifications.show({ message: 'Job updated successfully', color: 'teal' });
        }
      } else {
        const response = await request(() =>
          createJobRequest({
            ...form.values,
            closing_date: `${form.values.closingDate.getFullYear()}-${form.values.closingDate.getMonth() + 1}-${form.values.closingDate.getDate()}`,
          })
        );
        if (response.status === 201) {
          notifications.show({ message: 'Job posted successfully', color: 'teal' });
        }
      }
      navigate('/jobs');
    } else {
      form.validate();
    }
  };

  return (
    <Container>
      <Center>
        <Title order={1}>{id ? 'Edit Job' : 'Create Job'}</Title>
      </Center>
      <Fieldset legend="Job Details" p="md">
        <TextInput
          label="Title"
          placeholder="Enter job title"
          required
          {...form.getInputProps('title')}
        />
        <Select
          label="Line of Business"
          placeholder="Select line of business"
          data={['CCIBT', 'CLT', 'ICS', 'TCOO']}
          required
          {...form.getInputProps('lob')}
        />
        <MultiSelect
          label="Location"
          placeholder="Select location"
          data={[
            {
              value: 'HYD',
              label: 'Hyderabad',
            },
            {
              value: 'BLR',
              label: 'Bangalore',
            },
            {
              value: 'CHN',
              label: 'Chennai',
            },
            {
              value: 'MAN',
              label: 'Manila',
            },
          ]}
          required
          {...form.getInputProps('location')}
        />
        <DatePickerInput
          leftSection={<IconCalendar style={{ width: rem(18), height: rem(18) }} stroke={1.5} />}
          label="Closing Date"
          placeholder="Select closing date"
          required
          {...form.getInputProps('closingDate')}
          minDate={new Date()}
        />
      </Fieldset>

      <Fieldset legend="Job Description" p="md">
        {id ? (
          form.values.description && (
            <RTE
              content={form.values.description}
              onChange={(val) => form.setFieldValue('description', val)}
            />
          )
        ) : (
          <RTE
            content={form.values.description}
            onChange={(val) => form.setFieldValue('description', val)}
          />
        )}
      </Fieldset>
      <Center m="md">
        <Button onClick={handleSubmit}>{id ? 'Update Job' : 'Post Job'}</Button>
      </Center>
    </Container>
  );
}
