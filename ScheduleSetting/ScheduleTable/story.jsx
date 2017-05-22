import React from 'react';
import { storiesOf } from '@kadira/storybook';
import { checkA11y } from 'storybook-addon-a11y';
import ScheduleTable from './index';

const times = [
  '09:21',
  '11:55',
  '14:12',
  '16:25',
  '20:10',
];

const days = [
  {
    dayName: 'Monday',
    postingTimesTotal: 5,
    times: [
      '09:21',
      '11:55',
      '14:12',
      '16:25',
      '20:10',
    ],
  },
  {
    dayName: 'Tuesday',
    postingTimesTotal: 4,
    times,
  },
  {
    dayName: 'Wednesday',
    postingTimesTotal: 5,
    times,
  },
  {
    dayName: 'Thursday',
    postingTimesTotal: 6,
    times,
  },
  {
    dayName: 'Friday',
    postingTimesTotal: 9,
    times,
  },
  {
    dayName: 'Saturday',
    postingTimesTotal: 2,
    times,
  },
  {
    dayName: 'Sunday',
    postingTimesTotal: 3,
    times,
  },
];

storiesOf('ScheduleTable')
  .addDecorator(checkA11y)
  .add('default', () => (
    <ScheduleTable day={days} />
  ));
