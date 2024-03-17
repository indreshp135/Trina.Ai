import { Text, List, Blockquote } from '@mantine/core';

export function Instructions() {
  return (
    <>
      <Text size="lg">
        Welcome to the AI Based Interviewing System. Please follow the instructions below to
        complete your interview.
      </Text>
      <List>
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
            You will be asked 5 questions. You will have a minutes to answer each question.
          </Text>
        </List.Item>
        <List.Item>
          <Text size="lg">
            Once you are ready to begin, click the &quot;Start Interview&quot; button.
          </Text>
        </List.Item>
      </List>

      <Blockquote color="yellow" m="sm">
        <Text size="lg">
          <b>Notice:</b> This is a demo interview. The video will not be recorded and no analysis
          will be done. The questions asked are for demonstration purposes only. In original
          interview, questions will be based on the job role and resume.
        </Text>
      </Blockquote>
      <Blockquote color="red" m="sm">
        <Text size="lg">
          <b>Disclaimer:</b> By clicking the &quot;Start Interview&quot; button, you agree to the
          terms and conditions of the AI Based Interviewing System.{' '}
          <b>Exiting full screen mode will end the interview.</b>
        </Text>
      </Blockquote>
    </>
  );
}
