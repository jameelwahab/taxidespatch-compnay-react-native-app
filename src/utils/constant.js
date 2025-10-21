// export const googleApiKey = "AIzaSyCJG3tp-0y5oyqQfbarGQlW1GCVW6nM3Sw"
// export const googleApiKey = "AIzaSyCtUHsoi68e2BxUaObGg7fcNAX5IuRHR4E"

import {colors} from './colors';
import {icons} from './icons';

export const statusColors = {
  cancelled: {
    bg: '#DE4841',
    text: '#FFFFFF',
  },
  pending: {
    bg: '#EBBD46',
    text: '#FFFFFF',
  },
  live: {
    // bg: "#EBBD46",
    bg: '#A8D14B',
    text: '#FFFFFF',
  },
  completed: {
    bg: '#3B864B',
    text: '#FFFFFF',
  },
  assigned: {
    bg: '#428EDA',
    text: '#FFFFFF',
  },
  waiting: {
    bg: '#FF5C00',
    text: '#FFFFFF',
  },
  passenger_not_available: {
    bg: '#DE4841',
    text: '#FFFFFF',
  },
};

export const status = {
  completed: 'Finished',
  heading_toward_pickup: 'Heading to Pickup the passenger',
  heading_toward_dropoff: 'Heading to Drop the passenger at destination',
  picked: 'Picked up the passengers',
  live: 'Start the job',
  dropped: 'Dropped passengers at destination',
  reached_pickup: 'Reached at Pickup address',
  reached_dropoff: 'Arrived on Dropoff address',
  passenger_not_available: 'Passenger no show',
};

export const optionList = [
  {
    title: 'Cancel',
    icon: () => icons.cross(colors.icon, 25),
    value: 'cancel',
    onShow: ['live', 'assigned', 'pending'],
    forExternalDriver: true,
    forInternalDriver: true,
  },

  {
    title: 'Pending',
    icon: () => icons.clock_outlined(colors.icon),
    value: 'pending',
    onShow: ['assigned', 'cancelled'],
    forExternalDriver: true,
    forInternalDriver: true,
  },
  {
    title: 'Complete',
    icon: () => icons.check(colors.icon),
    value: 'complete',
    onShow: ['assigned', 'live', 'pending', 'waiting'],
    forExternalDriver: true,
    forInternalDriver: true,
  },
  {
    title: 'Edit',
    icon: () => icons.edit2(colors.icon),
    value: 'edit',
    onShow: ['waiting', 'pending', 'waiting', 'assigned'],
    forExternalDriver: true,
    forInternalDriver: true,
  },

  {
    title: 'Delete',
    icon: () => icons.trashFilled(colors.icon),
    value: 'delete',
    onShow: ['waiting', 'pending', 'assigned'],
    forExternalDriver: true,
    forInternalDriver: true,
  },
  {
    title: 'No Show',
    icon: () => icons.eyeClose(colors.icon),
    value: 'noshow',
    onShow: ['assigned'],
    forExternalDriver: true,
    forInternalDriver: false,
  },
  {
    title: 'Manage Payout',
    icon: () => icons.managePayout(colors.icon),
    value: 'managePayout',
    onShow: ['passenger_not_available'],
    forExternalDriver: true,
    forInternalDriver: true,
  },
  {
    title: 'Preview Pdf',
    icon: () => icons.eyeOpen(colors.icon),
    value: 'preview',
    onShow: [
      'waiting',
      'pending',
      'waiting',
      'assigned',
      'live',
      'completed',
      'cancelled',
      'passenger_not_available',
    ],
    forExternalDriver: true,
    forInternalDriver: true,
  },
  {
    title: 'Download Pdf',
    icon: () => icons.download(colors.icon),
    value: 'download',
    onShow: [
      'waiting',
      'pending',
      'waiting',
      'assigned',
      'live',
      'completed',
      'cancelled',
      'passenger_not_available',
    ],
    forExternalDriver: true,
    forInternalDriver: true,
  },
];

export const receiptOptionList = [
  {
    title: 'Preview Pdf',
    icon: () => icons.eyeOpen(colors.icon),
    value: 'preview',
  },
  {
    title: 'Download Pdf',
    icon: () => icons.download(colors.icon),
    value: 'download',
  },
  {
    title: 'Delete',
    icon: () => icons.trashFilled(colors.icon, 25),
    value: 'delete',
  },
];

export const jobPaymentOptionList = [
  {
    title: 'Cash',
    value: 'cash',
  },
  {
    title: 'Account',
    value: 'account',
  },
  {
    title: 'Card',
    value: 'card',
  },
];

export const payoutPaymentOptionList = [
  {
    title: 'Cash',
    value: 'cash',
  },
  {
    title: 'Account',
    value: 'account',
  },
  {
    title: 'Cheque Deposit',
    value: 'check',
  },
];

export const payoutTypeList = [
  {
    title: 'Internal Drivers',
    value: 'internal',
  },
  {
    title: 'External Drivers',
    value: 'external',
  },
];

export const currenciesList = [
  {title: 'US Dollar (USD)', value: '$'},
  // {title: 'Australian Dollar (AUD)', value: 'A$'},
  // {title: 'Canadian Dollar (CAD)', value: 'C$'},
  // {title: 'New Zealand Dollar (NZD)', value: 'NZ$'},
  // {title: 'Singapore Dollar (SGD)', value: 'S$'},
  // {title: 'Euro (EUR)', value: '€'},
  {title: 'British Pound (GBP)', value: '£'},
];

export const filtersDateList = [
  {
    title: 'Last 30 Days',
    value: 'last30days',
  },
  {
    title: 'Yesterday',
    value: 'yesterday',
  },
  {
    title: 'Last 7 Days',
    value: 'last7days',
  },
  {
    title: 'Current Month',
    value: 'currentMonth',
  },
  {
    title: 'Last Month',
    value: 'lastMonth',
  },
  {
    title: 'Current Year',
    value: 'currentYear',
  },
  {
    title: 'Last Year',
    value: 'lastYear',
  },
  {
    title: 'Custom Date Range',
    value: 'customDate',
  },
];

export const companySettingsRadiusMessageKeywordList = [
  {
    title: 'Total Distance',
    value: '{total_distance}',
  },
  {title: 'Radius', value: '{radius}'},
];

export const dashboardActiveFilterVlaue = {
  title: 'Last 7 Days',
  value: 'last7days',
};

export const dashboardTabList = ['Live Jobs', 'Pending Jobs'];
export const genderList = ['male', 'female'];
export const driverActiveOrInActiveList = ['active', 'inactive'];
export const internalExternalDriversList = [
  'Internal Drivers',
  'External Drivers',
];
