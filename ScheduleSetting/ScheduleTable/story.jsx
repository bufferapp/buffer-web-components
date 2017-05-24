import React from 'react';
import { storiesOf } from '@kadira/storybook';
import { checkA11y } from 'storybook-addon-a11y';
import ScheduleTable from './index';

const times = [
  '09:21',
  '11:55',
];

const timesEmpty = [];

const days = [
  {
    dayName: 'Monday',
    postingTimesTotal: times.length,
    times,
  },
  {
    dayName: 'Tuesday',
    postingTimesTotal: times.length,
    times,
  },
  {
    dayName: 'Wednesday',
    postingTimesTotal: times.length,
    times,
  },
  {
    dayName: 'Thursday',
    postingTimesTotal: times.length,
    times,
  },
  {
    dayName: 'Friday',
    postingTimesTotal: times.length,
    times,
  },
  {
    dayName: 'Saturday',
    postingTimesTotal: times.length,
    times,
  },
  {
    dayName: 'Sunday',
    postingTimesTotal: times.length,
    times,
  },
];

const withEmptyDays = [
  {
    dayName: 'Monday',
    postingTimesTotal: timesEmpty.length,
    times: timesEmpty,
  },
  {
    dayName: 'Tuesday',
    postingTimesTotal: timesEmpty.length,
    times: timesEmpty,
  },
  {
    dayName: 'Wednesday',
    postingTimesTotal: timesEmpty.length,
    times: timesEmpty,
  },
  {
    dayName: 'Thursday',
    postingTimesTotal: timesEmpty.length,
    times: timesEmpty,
  },
  {
    dayName: 'Friday',
    postingTimesTotal: timesEmpty.length,
    times: timesEmpty,
  },
  {
    dayName: 'Saturday',
    postingTimesTotal: timesEmpty.length,
    times: timesEmpty,
  },
  {
    dayName: 'Sunday',
    postingTimesTotal: timesEmpty.length,
    times: timesEmpty,
  },
];

storiesOf('ScheduleTable')
  .addDecorator(checkA11y)
  .add('default', () => (
    <ScheduleTable day={days} />
  ))
  .add('withEmptyDays', () => (
    <ScheduleTable day={withEmptyDays} />
  ));
