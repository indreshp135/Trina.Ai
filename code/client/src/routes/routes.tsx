import { lazy, Suspense } from 'react';

import { LoadingOverlay } from '@mantine/core';

// Pages
import { GeneralPageContainer } from '@/pages/General.page';
import { HeaderPage } from '@/pages/Header.page';

// Components
const CreateEditJob = lazy(() => import('@/components/CreateEditJob'));
const JobList = lazy(() => import('@/components/JobList'));
const JobView = lazy(() => import('@/components/JobView'));
const TopLanding = lazy(() => import('@/components/Landing/TopLanding'));
const Features = lazy(() => import('@/components/Landing/Features'));
const FAQ = lazy(() => import('@/components/Landing/FAQ'));
const Auth = lazy(() => import('@/components/Auth'));
const Interview = lazy(() => import('@/components/Interview'));
const InterviewOver = lazy(() => import('@/components/InterviewOver'));
const UploadResume = lazy(() => import('@/components/UploadResume'));
const CandidateView = lazy(() => import('@/components/CandidateView'));
const CandidateList = lazy(() => import('@/components/CandidateList'));

export const publicRoutes = [
  {
    url: '/',
    component: (
      <HeaderPage
        child={
          <Suspense
            fallback={
              <LoadingOverlay
                loaderProps={{
                  type: 'bars',
                }}
              />
            }
          >
            <TopLanding />
            <Features />
            <FAQ />
          </Suspense>
        }
      />
    ),
    name: 'AuthPageContainer',
  },
  {
    url: '/auth',
    component: (
      <HeaderPage
        child={
          <Suspense
            fallback={
              <LoadingOverlay
                loaderProps={{
                  type: 'bars',
                }}
              />
            }
          >
            <Auth />
          </Suspense>
        }
      />
    ),
    name: 'AuthPageContainer',
  },
  {
    url: '/interview/:id',
    component: (
      <HeaderPage
        child={
          <Suspense
            fallback={
              <LoadingOverlay
                loaderProps={{
                  type: 'bars',
                }}
              />
            }
          >
            <Interview />
          </Suspense>
        }
      />
    ),
    name: 'InterviewPage',
  },
  {
    url: '/interview-over',
    component: (
      <HeaderPage
        child={
          <Suspense
            fallback={
              <LoadingOverlay
                loaderProps={{
                  type: 'bars',
                }}
              />
            }
          >
            <InterviewOver />
          </Suspense>
        }
      />
    ),
    name: 'InterviewOverPage',
  },
];

export const privateRoutes = [
  {
    url: '/jobs',
    component: (
      <GeneralPageContainer
        child={
          <Suspense
            fallback={
              <LoadingOverlay
                loaderProps={{
                  type: 'bars',
                }}
              />
            }
          >
            <JobList />
          </Suspense>
        }
      />
    ),
    name: 'JobsPageContainer',
  },
  {
    url: '/jobs/closed',
    component: (
      <GeneralPageContainer
        child={
          <Suspense
            fallback={
              <LoadingOverlay
                loaderProps={{
                  type: 'bars',
                }}
              />
            }
          >
            <JobList closed />
          </Suspense>
        }
      />
    ),
    name: 'JobsPageContainer',
  },
  {
    url: '/job/:id',
    component: (
      <GeneralPageContainer
        child={
          <Suspense
            fallback={
              <LoadingOverlay
                loaderProps={{
                  type: 'bars',
                }}
              />
            }
          >
            <JobView />
          </Suspense>
        }
      />
    ),
    name: 'JobPageContainer',
  },
  {
    url: '/create-job',
    component: (
      <GeneralPageContainer
        child={
          <Suspense
            fallback={
              <LoadingOverlay
                loaderProps={{
                  type: 'bars',
                }}
              />
            }
          >
            <CreateEditJob />
          </Suspense>
        }
      />
    ),
    name: 'CreateJobPageContainer',
  },
  {
    url: '/edit-job/:id',
    component: (
      <GeneralPageContainer
        child={
          <Suspense
            fallback={
              <LoadingOverlay
                loaderProps={{
                  type: 'bars',
                }}
              />
            }
          >
            <CreateEditJob />
          </Suspense>
        }
      />
    ),
    name: 'EditJobPageContainer',
  },
  {
    url: '/upload-resume',
    component: (
      <GeneralPageContainer
        child={
          <Suspense
            fallback={
              <LoadingOverlay
                loaderProps={{
                  type: 'bars',
                }}
              />
            }
          >
            <UploadResume />
          </Suspense>
        }
      />
    ),
    name: 'ProfilePageContainer',
  },
  {
    url: '/candidate',
    component: (
      <GeneralPageContainer
        child={
          <Suspense
            fallback={
              <LoadingOverlay
                loaderProps={{
                  type: 'bars',
                }}
              />
            }
          >
            <CandidateView />
          </Suspense>
        }
      />
    ),
    name: 'ProfilePageContainer',
  },
  {
    url: '/candidates',
    component: (
      <GeneralPageContainer
        child={
          <Suspense
            fallback={
              <LoadingOverlay
                loaderProps={{
                  type: 'bars',
                }}
              />
            }
          >
            <CandidateList />
          </Suspense>
        }
      />
    ),
    name: 'ProfilePageContainer',
  },
];
