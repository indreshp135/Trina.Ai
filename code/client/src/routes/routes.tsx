import { IconHome } from '@tabler/icons-react';

import { GeneralPageContainer } from '@/pages/General.page';
import { AuthPageContainer } from '@/pages/Auth.page';
import { LandingPageContainer } from '@/pages/Landing.page';
import { RTE } from '@/components/RTE';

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
    url: '/home',
    component: <GeneralPageContainer child={<RTE />} />,
    name: 'AuthPageContainer',
  },
];

export const privateRoutes = [
  // {
  //   url: '/home',
  //   component: <GeneralPageContainer child={<div>Home</div>} />,
  //   name: 'AuthPageContainer'
  // }
];

export const navLinks = [
  {
    label: 'Home',
    link: '/home',
    icon: IconHome,
  },
];
