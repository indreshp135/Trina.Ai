import React from 'react';
import { useRecordWebcam } from 'react-record-webcam';
import {
  Center,
  Skeleton,
  Title,
  Text,
  Paper,
  List,
  Blockquote,
  Grid,
  Stack,
  Button,
  SimpleGrid,
  Select,
} from '@mantine/core';

// AI Based Interviewing System
// Interview Instructions
// Welcome to the AI Based Interviewing System. Please follow the instructions below to complete your interview.
// 1. Select the camera and microphone you would like to use for the interview.
// 2. Click the "Start Interview" button to begin the interview.
// 3. Make sure you are in a well-lit area and your surroundings are quiet.
// 4. Answer the questions to the best of your ability. Your communication skills, confidence along with technical knowledge will be evaluated.
// 5 You will be asked 5 questions. You will have a minutes to answer each question.
// 6. Once you are ready to begin, click the "Start Interview" button below.
// Note: This interview will be recorded and reviewed by the hiring team. Please make sure you are ready before starting the interview.
// Disclaimer: By clicking the "Start Interview" button, you agree to the terms and conditions of the AI Based Interviewing System.

export function InterviewInstructions() {
  const {
    activeRecordings,
    // cancelRecording,
    // clearPreview,
    createRecording,
    devicesByType,
    // devicesById,
    // download,
    // muteRecording,
    openCamera,
    // pauseRecording,
    // resumeRecording,
    // startRecording,
    // stopRecording,
  } = useRecordWebcam();

  const [videoDeviceId, setVideoDeviceId] = React.useState<string>(
    devicesByType?.video?.[0]?.deviceId || ''
  );
  const [audioDeviceId, setAudioDeviceId] = React.useState<string>(
    devicesByType?.audio?.[0]?.deviceId || ''
  );

  const start = async () => {
    const recording = await createRecording(videoDeviceId, audioDeviceId);
    if (recording) await openCamera(recording.id);
  };

  return (
    <>
      <Center>
        <Title order={1}>Interview Instructions</Title>
      </Center>
      <Grid>
        <Grid.Col span={8}>
          <Paper shadow="md" radius="md" h="100%" withBorder m="md" p="xl">
            <Text size="lg">
              Welcome to the AI Based Interviewing System. Please follow the instructions below to
              complete your interview.
            </Text>
            <List>
              <List.Item>
                <Text size="lg">
                  Select the camera and microphone you would like to use for the interview.
                </Text>
              </List.Item>
              <List.Item>
                <Text size="lg">
                  Click the &quot;Start Interview&quot; button to begin the interview.
                </Text>
              </List.Item>
              <List.Item>
                <Text size="lg">
                  Make sure you are in a well-lit area and your surroundings are quiet.
                </Text>
              </List.Item>
              <List.Item>
                <Text size="lg">
                  Answer the questions to the best of your ability. Your communication skills,
                  confidence along with technical knowledge will be evaluated.
                </Text>
              </List.Item>
              <List.Item>
                <Text size="lg">
                  You will be asked 5 questions. You will have a minutes to answer each question.
                </Text>
              </List.Item>
              <List.Item>
                <Text size="lg">
                  Once you are ready to begin, click the &quot;Start Interview&quot; button below.
                </Text>
              </List.Item>
              <List.Item>
                <Text size="lg">
                  <b>Note:</b> This interview will be recorded and reviewed by the hiring team.
                  Please Please make make sure you are ready before starting the interview.
                </Text>
              </List.Item>
            </List>
            <Blockquote color="red" m="sm">
              <Text size="lg">
                <b>Disclaimer:</b> By clicking the &quot;Start Interview&quot; button, you agree to
                the terms and conditions of the AI Based Interviewing System.
              </Text>
            </Blockquote>
            <Center>
              <Button onClick={start}>Select Devices before Interview</Button>
            </Center>
          </Paper>
        </Grid.Col>
        <Grid.Col span={4}>
          <Center m="md" h="100%">
            {activeRecordings?.length === 0 && (
              <Skeleton
                visible
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: 10,
                  boxShadow: '0 0 10px rgba(0, 0, 0, 0.1)',
                  transform: 'scaleX(-1)',
                  objectFit: 'cover',
                }}
              >
                <Text>
                  Your camera and microphone will appear here once you click the &quot;Check
                  Devices&quot;
                </Text>
              </Skeleton>
            )}

            {activeRecordings?.map((recording) => (
              <Stack gap="md" key={recording.id}>
                <video
                  ref={recording.webcamRef}
                  width="100%"
                  height="auto"
                  autoPlay
                  playsInline
                  muted
                  style={{
                    borderRadius: 10,
                    boxShadow: '0 0 10px rgba(0, 0, 0, 0.1)',
                  }}
                />
                <SimpleGrid cols={2}>
                  <Select
                    label="Camera"
                    placeholder="Pick camera"
                    data={devicesByType?.video?.map((device) => ({
                      value: device.deviceId,
                      label: device.label,
                      'data-deviceid': device.deviceId,
                    }))}
                    defaultValue={devicesByType?.video?.[0]?.deviceId}
                    value={videoDeviceId}
                    onChange={(e) => {
                      if (e) setVideoDeviceId(e);
                    }}
                  />
                  <Select
                    label="Microphone"
                    placeholder="Pick microphone"
                    data={devicesByType?.audio?.map((device) => ({
                      value: device.deviceId,
                      label: device.label,
                      'data-deviceid': device.deviceId,
                    }))}
                    defaultValue={devicesByType?.audio?.[0]?.deviceId}
                    value={audioDeviceId}
                    onChange={(e) => {
                      if (e) setAudioDeviceId(e);
                    }}
                  />
                </SimpleGrid>
                <Center>
                  <Button disabled={videoDeviceId === '' || audioDeviceId === ''}>
                    Start Interview
                  </Button>
                </Center>
              </Stack>
            ))}
          </Center>
        </Grid.Col>
      </Grid>
    </>
  );
}
