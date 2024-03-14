import { Accordion, Grid, Container, Title } from '@mantine/core';
import { DotLottiePlayer } from '@dotlottie/react-player';
import classes from './FAQ.module.css';

export default function FAQ() {
  return (
    <div className={classes.wrapper}>
      <Container size="lg">
        <Grid id="faq-grid" gutter={50}>
          <Grid.Col span={{ base: 12, md: 6 }}>
            <DotLottiePlayer
              src="https://lottie.host/1fde0cc9-fee9-422c-9d8d-e4b75bbfe1ae/OeYVnsPpzz.lottie"
              autoplay
            />
          </Grid.Col>
          <Grid.Col span={{ base: 12, md: 6 }}>
            <Title order={2} ta="left" className={classes.title}>
              Frequently Asked Questions
            </Title>

            <Accordion chevronPosition="right" defaultValue="reset-password" variant="separated">
              <Accordion.Item className={classes.item} value="reset-password">
                <Accordion.Control>
                  How does GPT ensure accurate resume filtering?
                </Accordion.Control>
                <Accordion.Panel>
                  GPT leverages advanced natural language processing to understand the semantic
                  meaning of both job descriptions and resumes. It comprehends context, synonyms,
                  and industry-specific terminology, facilitating precise matching of candidate
                  skills and qualifications with job requirements.
                </Accordion.Panel>
              </Accordion.Item>

              <Accordion.Item className={classes.item} value="another-account">
                <Accordion.Control>Can GPT eliminate bias in the hiring process?</Accordion.Control>
                <Accordion.Panel>
                  Yes, GPT helps reduce bias by focusing solely on qualifications and skills
                  mentioned in resumes, without considering factors like gender, ethnicity, or
                  background. This fosters a fairer selection process based on merit alone.
                </Accordion.Panel>
              </Accordion.Item>

              <Accordion.Item className={classes.item} value="newsletter">
                <Accordion.Control>
                  How does GPT improve efficiency in recruiting?
                </Accordion.Control>
                <Accordion.Panel>
                  By automating the initial screening process, GPT swiftly identifies top
                  candidates, saving recruiters significant time and effort. Recruiters can then
                  concentrate on interviewing and evaluating the most promising applicants,
                  streamlining the hiring process.
                </Accordion.Panel>
              </Accordion.Item>

              <Accordion.Item className={classes.item} value="credit-card">
                <Accordion.Control>
                  Is GPT adaptable to different resume formats and styles?
                </Accordion.Control>
                <Accordion.Panel>
                  Absolutely, GPT&apos;s natural language processing capabilities enable it to
                  understand resumes written in various formats and styles. Whether it&apos;s a
                  traditional resume or a more creative portfolio, GPT can extract relevant
                  information accurately, ensuring flexibility in the screening process.
                </Accordion.Panel>
              </Accordion.Item>
            </Accordion>
          </Grid.Col>
        </Grid>
      </Container>
    </div>
  );
}
