import { IconBriefcase } from '@tabler/icons-react';

import { GeneralPageContainer } from '@/pages/General.page';
import { AuthPageContainer } from '@/pages/Auth.page';
import { LandingPageContainer } from '@/pages/Landing.page';

import { CreateEditJob } from '@/components/CreateEditJob';
import { JobList } from '@/components/JobList';
import { JobView } from '@/components/JobView';
import { InterviewPage } from '@/pages/Interview.page';

export const publicRoutes = [
  {
    url: '/',
    component: <LandingPageContainer />,
    name: 'AuthPageContainer',
  },
  {
    url: '/auth',
    component: <AuthPageContainer />,
    name: 'AuthPageContainer',
  },
  {
    url: '/interview',
    component: <InterviewPage />,
    name: 'InterviewPage',
  },
];

export const privateRoutes = [
  {
    url: '/jobs',
    component: <GeneralPageContainer child={<JobList />} />,
    name: 'JobsPageContainer',
  },
  {
    url: '/job/:id',
    component: <GeneralPageContainer child={<JobView />} />,
    name: 'JobPageContainer',
  },
  {
    url: '/create-job',
    component: <GeneralPageContainer child={<CreateEditJob />} />,
    name: 'CreateJobPageContainer',
  },
  {
    url: '/edit-job/:id',
    component: <GeneralPageContainer child={<CreateEditJob />} />,
    name: 'EditJobPageContainer',
  },
];

export const navLinks = [
  {
    label: 'List Jobs',
    link: '/jobs',
    icon: IconBriefcase,
  },
];
