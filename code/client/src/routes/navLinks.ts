import {
  IconAlignBoxBottomLeft,
  IconBriefcase,
  IconBriefcase2,
  IconBriefcaseOff,
  IconSearch,
} from '@tabler/icons-react';

export const navLinks = [
  {
    label: 'Open Jobs',
    link: '/jobs',
    icon: IconBriefcase,
    user: 'admin',
  },
  {
    label: 'Closed Jobs',
    link: '/jobs/closed',
    icon: IconBriefcaseOff,
    user: 'admin',
  },
  {
    label: 'Interviewed Jobs',
    link: '/jobs/interviewed',
    icon: IconBriefcase2,
    user: 'admin',
  },
  {
    label: 'Search Jobs',
    link: '/search-jobs',
    icon: IconSearch,
    user: 'client',
  },
  {
    label: 'Applied Jobs',
    link: '/applied-jobs',
    icon: IconAlignBoxBottomLeft,
    user: 'client',
  },
];
