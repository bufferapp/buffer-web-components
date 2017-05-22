import React from 'react';
import { storiesOf } from '@kadira/storybook';
import { checkA11y } from 'storybook-addon-a11y';
import ScheduleTable from './index';

const days = [
  {
    dayName: 'Monday',
    postingTimesTotal: 5,
  },
  {
    dayName: 'Tuesday',
    postingTimesTotal: 4,
  },
  {
    dayName: 'Wednesday',
    postingTimesTotal: 5,
  },
  {
    dayName: 'Thursday',
    postingTimesTotal: 6,
  },
  {
    dayName: 'Friday',
    postingTimesTotal: 9,
  },
  {
    dayName: 'Saturday',
    postingTimesTotal: 2,
  },
  {
    dayName: 'Sunday',
    postingTimesTotal: 3,
  },
];

storiesOf('ScheduleTable')
  .addDecorator(checkA11y)
  .add('default', () => (
    <ScheduleTable day={days} />
  ));
