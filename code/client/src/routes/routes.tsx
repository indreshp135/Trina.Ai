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
const CandidateView = lazy(() => import('@/components/CandidateView'));
const CandidateList = lazy(() => import('@/components/CandidateList'));
const SearchJob = lazy(() => import('@/components/SearchJobs'));
const Register = lazy(() => import('@/components/Auth/Register'));
const DemoInterview = lazy(() => import('@/components/DemoInterview'));
const AppliedJobs = lazy(() => import('@/components/AppliedJobs'));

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
    name: 'LandingPage',
  },
  {
    url: '/login',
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
    name: 'AuthPage',
  },
  {
    url: '/register',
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
            <Register />
          </Suspense>
        }
      />
    ),
    name: 'AuthPage',
  },
  {
    url: '/interview',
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
            <DemoInterview />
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
    user: 'client',
  },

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
    name: 'JobsPage',
    user: 'admin',
  },
  {
    url: '/search-jobs',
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
            <SearchJob />
          </Suspense>
        }
      />
    ),
    name: 'SearchJobsPage',
    user: 'client',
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
    user: 'admin',
  },
  {
    url: '/jobs/interviewed',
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
            <JobList interviewed />
          </Suspense>
        }
      />
    ),
    name: 'JobsPageContainer',
    user: 'admin',
  },
  {
    url: '/jobs/:id',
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
    name: 'JobPage',
    user: 'admin',
  },
  {
    url: '/search-jobs/:id',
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
            <JobView apply />
          </Suspense>
        }
      />
    ),
    name: 'JobPage',
    user: 'client',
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
    name: 'CreateJobPage',
    user: 'admin',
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
    name: 'EditJobPage',
    user: 'admin',
  },
  {
    url: '/candidate/:id',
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
    name: 'IndividualProfilePage',
    user: 'admin',
  },
  {
    url: '/interviewed-candidate/:id',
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
            <CandidateView interviewed />
          </Suspense>
        }
      />
    ),
    name: 'IndividualProfilePage',
    user: 'admin',
  },

  {
    url: '/jobs/closed/:id',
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
    name: 'CandidatesPage',
    user: 'admin',
  },
  {
    url: '/jobs/interviewed/:id',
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
            <CandidateList interviewed />
          </Suspense>
        }
      />
    ),
    name: 'CandidatesPage',
    user: 'admin',
  },
  {
    url: '/applied-jobs',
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
            <AppliedJobs />
          </Suspense>
        }
      />
    ),
    name: 'AppliedJobsPage',
    user: 'client',
  },
];
