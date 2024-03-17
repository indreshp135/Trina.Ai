/* eslint-disable jsx-a11y/media-has-caption */
import React, { useEffect } from 'react';
import { useRecordWebcam } from 'react-record-webcam';
import {
  Center,
  Title,
  Paper,
  Grid,
  Stack,
  Button,
  SimpleGrid,
  Select,
  ActionIcon,
  Tooltip,
  Text,
} from '@mantine/core';
import { FullScreen, useFullScreenHandle } from 'react-full-screen';
import { notifications } from '@mantine/notifications';
import { useNavigate, useParams } from 'react-router-dom';
import { preloadVideo } from '@remotion/preload';
import { CountdownCircleTimer } from 'react-countdown-circle-timer';
import axios from 'axios';
import { Instructions } from './Instructions';
import aiperson from './aiperson.png';
import { useLoading } from '@/hooks/useLoading';
import { getQuestionsRequest } from '@/utils/requests';
import { ROOT_BACKEND_URL as BACKEND_URL } from '@/config';
import { ANSWER_URL } from '@/utils/urls';

const INTERVIEW_DURATION = 60;

export default function Interview() {
  const navigate = useNavigate();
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
    closeCamera,
    // pauseRecording,
    // resumeRecording,
    startRecording,
    stopRecording,
  } = useRecordWebcam({
    mediaRecorderOptions: {
      mimeType: 'video/webm;codecs=vp9',
    },
  });

  const recorderStyle: React.CSSProperties = {
    position: 'fixed',
    bottom: 10,
    left: '50%',
    transform: 'translateX(-50%)',
    zIndex: 1000,
  };

  const aicam = React.useRef<HTMLVideoElement>(null);

  const centerView: React.CSSProperties = {
    maxWidth: '100%',
    width: '100vw',
    aspectRatio: '16 / 9',
    transition: 'all 0.5s ease-in',
  };

  const cornerView: React.CSSProperties = {
    position: 'fixed',
    top: 10,
    left: 10,
    width: '320px',
    aspectRatio: '16 / 9',
    borderRadius: 10,
    boxShadow: '0 0 10px rgba(0, 0, 0, 0.1)',
    transition: 'all 0.5s ease-in',
  };

  const { id } = useParams();

  const [aicamStyle, setAicamStyle] = React.useState<React.CSSProperties>(centerView);

  const [webcamStyle, setWebcamStyle] = React.useState<React.CSSProperties>(cornerView);

  const [duration, setDuration] = React.useState(INTERVIEW_DURATION);

  const [interviewVideosUrl, setInterviewVideosUrl] = React.useState<QuestionDataType[]>([]);

  const [vtt, setVtt] = React.useState('');

  const { request } = useLoading();

  const prefetch = async () => {
    if (!id) return;
    const response = await request(() => getQuestionsRequest(id));
    if (response) {
      await setInterviewVideosUrl(response.data.list_of_videos);
    }
    interviewVideosUrl.forEach((videos: QuestionDataType) => {
      preloadVideo(BACKEND_URL + videos.url);
    });
  };

  useEffect(() => {
    prefetch();
  }, [id]);

  const [aiPlaying, setAiPlaying] = React.useState(false);
  const [capturing, setCapturing] = React.useState(false);
  const [currentQuestion, setCurrentQuestion] = React.useState(0);

  const endinterview = async () => {
    if (!aicam.current) return;
    aicam.current.src = '/ending.mp4';
    setVtt('/ending.vtt');

    aicam.current.onloadeddata = () => {
      setAiPlaying(true);
      setAicamStyle(centerView);
      setWebcamStyle(cornerView);
      aicam.current?.play();
    };

    aicam.current.onended = () => {
      notifications.show({
        title: 'Interview',
        message: 'Interview has ended.',
        color: 'green',
      });
      setVtt('');
      closeCamera(activeRecordings[0].id);

      navigate('/interview-over');
    };
  };

  const waitToAnswer = () => {
    setAicamStyle(cornerView);
    setWebcamStyle(centerView);
    setCapturing(true);
    startRecording(activeRecordings[0].id);
  };

  const playQuestion = async () => {
    if (currentQuestion === interviewVideosUrl.length) {
      endinterview();
      return;
    }
    if (!aicam.current) return;
    aicam.current.src = BACKEND_URL + interviewVideosUrl[currentQuestion].url;
    setVtt(BACKEND_URL + interviewVideosUrl[currentQuestion].vtt);

    aicam.current.onloadeddata = () => {
      setAiPlaying(true);
      setAicamStyle(centerView);
      setWebcamStyle(cornerView);
      aicam.current?.play();
    };

    aicam.current.onended = async () => {
      await setAiPlaying(false);
      await setCurrentQuestion(currentQuestion + 1);
      await setVtt('');
      waitToAnswer();
    };
  };

  const appreciation = (onTime: boolean) => {
    if (currentQuestion === interviewVideosUrl.length) {
      endinterview();
      return;
    }
    if (!aicam.current) return;
    aicam.current.src = onTime ? '/ontime.mp4' : '/timeup.mp4';
    setVtt(onTime ? '/ontime.vtt' : '/timeup.vtt');

    aicam.current.onloadeddata = () => {
      setAiPlaying(true);
      setAicamStyle(centerView);
      setWebcamStyle(cornerView);
      aicam.current?.play();
    };

    aicam.current.onended = async () => {
      await setAiPlaying(false);
      await setVtt('');
      playQuestion();
    };
  };

  const endRecording = async (remainingTime: number, onTime: boolean) => {
    await setCapturing(false);
    await stopRecording(activeRecordings[0].id);
    await setDuration(INTERVIEW_DURATION);
    // console.log(`recording for ${currentQuestion}`, activeRecordings[0].objectURL);
    await setAicamStyle(centerView);
    await setWebcamStyle(cornerView);
    const formData = new FormData();
    const file = new File(
      [activeRecordings[0].blobChunks[currentQuestion - 1]],
      `${`${interviewVideosUrl[currentQuestion - 1].id}_${id}_${currentQuestion - 1}`}.webm`
    );
    formData.append('file_uploaded', file);
    formData.append('question_id', interviewVideosUrl[currentQuestion - 1].id);

    axios
      .post(ANSWER_URL, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Token ${localStorage.getItem('token')}`,
        },
      })
      .then(() => {
        notifications.show({
          title: `Question ${currentQuestion}`,
          message: 'Answer submitted successfully.',
          color: 'green',
        });
      })
      .catch((error) => {
        notifications.show({
          title: `Question ${currentQuestion}`,
          message: error.response,
          color: 'red',
        });
      });

    // await download(activeRecordings[0].id);
    // await clearPreview(activeRecordings[0].id);
    setTimeout(() => {
      appreciation(onTime);
    }, 1000);
  };

  const startInterview = async () => {
    if (!aicam.current) return;
    aicam.current.src = '/starting.mp4';
    aicam.current.textTracks[0].mode = 'showing';

    await setTimeout(() => {}, 1000);

    setVtt('/starting.vtt');

    aicam.current.onloadeddata = () => {
      setAiPlaying(true);
      setAicamStyle(centerView);
      setWebcamStyle(cornerView);
      aicam.current?.play();
    };

    aicam.current.onended = async () => {
      await setAiPlaying(false);
      await setVtt('');
      playQuestion();
    };
  };

  const handle = useFullScreenHandle();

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

  const [testStarted, setTestStarted] = React.useState(false);

  useEffect(() => {
    if (testStarted && !handle.active) {
      notifications.show({
        title: 'Interview',
        message: 'You have exited full screen mode. Interview has ended.',
        color: 'red',
      });
      closeCamera(activeRecordings[0].id);
      navigate('/interview-over');
    }
  }, [handle.active]);

  return (
    <>
      <Center>
        <Title order={1}>Interview Instructions</Title>
      </Center>
      <Grid justify="center">
        <Grid.Col
          span={{
            base: 12,
            md: 8,
          }}
        >
          <Paper shadow="md" radius="md" h="100%" withBorder m="md" p="xl">
            <Instructions />
            <Center>
              <Button onClick={start}>Select Devices before Interview</Button>
            </Center>
          </Paper>
        </Grid.Col>
        <Grid.Col
          span={{
            base: 12,
            md: 4,
          }}
          display={activeRecordings?.length ? 'block' : 'none'}
        >
          <Center m="md" h="100%">
            {activeRecordings?.map((recording) => (
              <Stack gap="md" key={recording.id}>
                <div
                  style={{
                    width: '100%',
                    aspectRatio: '16 / 9',
                    borderRadius: 10,
                    boxShadow: '0 0 10px rgba(0, 0, 0, 0.1)',
                  }}
                >
                  <FullScreen handle={handle}>
                    <Center style={{ height: '100%', width: '100%' }}>
                      <video
                        ref={recording.webcamRef}
                        style={testStarted ? webcamStyle : { height: 'auto', width: '100%' }}
                        autoPlay
                        playsInline
                        muted
                      />

                      {testStarted && capturing && (
                        <div style={recorderStyle}>
                          <CountdownCircleTimer
                            onComplete={(time) => {
                              endRecording(time, false);
                            }}
                            initialRemainingTime={INTERVIEW_DURATION}
                            isPlaying={capturing}
                            isGrowing
                            duration={duration}
                            colors="#ff0000"
                            size={100}
                          >
                            {({ remainingTime }) => (
                              <Tooltip label="Click to stop recording" position="top">
                                <ActionIcon
                                  size="xl"
                                  radius="xl"
                                  color="red"
                                  onClick={async () => {
                                    await endRecording(remainingTime, true);
                                  }}
                                >
                                  <Text size="lg">{remainingTime}</Text>
                                </ActionIcon>
                              </Tooltip>
                            )}
                          </CountdownCircleTimer>
                        </div>
                      )}

                      <video
                        style={testStarted && aiPlaying ? aicamStyle : { display: 'none' }}
                        ref={aicam}
                        crossOrigin="use-credentials"
                        controls
                      >
                        <track kind="subtitles" src={vtt} srcLang="en" label="English" default />
                      </video>

                      <img
                        alt="ai"
                        style={testStarted && !aiPlaying ? aicamStyle : { display: 'none' }}
                        src={aiperson}
                      />
                    </Center>
                  </FullScreen>
                </div>
                <SimpleGrid cols={2}>
                  <Select
                    label="Camera"
                    placeholder="Pick camera"
                    data={devicesByType?.video?.map((device) => ({
                      value: device.deviceId,
                      label: device.label,
                      'data-deviceid': device.deviceId,
                    }))}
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
                    value={audioDeviceId}
                    onChange={(e) => {
                      if (e) setAudioDeviceId(e);
                    }}
                  />
                </SimpleGrid>
                <Center>
                  <Button
                    onClick={async () => {
                      await setTestStarted(true);
                      await handle.enter();
                      setTimeout(() => {
                        startInterview();
                      }, 1000);
                    }}
                    disabled={videoDeviceId === '' || audioDeviceId === ''}
                  >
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
