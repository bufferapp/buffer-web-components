import React from 'react';
import { storiesOf } from '@kadira/storybook';
import { checkA11y } from 'storybook-addon-a11y';
import Schedule from './index';

const days = [
  {
    dayName: 'Monday',
    postingTimes: '5 Posting Times',
  },
  {
    dayName: 'Tuesday',
    postingTimes: '4 Posting Times',
  },
  {
    dayName: 'Wednesday',
    postingTimes: '5 Posting Times',
  },
  {
    dayName: 'Thursday',
    postingTimes: '6 Posting Times',
  },
  {
    dayName: 'Friday',
    postingTimes: '9 Posting Times',
  },
  {
    dayName: 'Saturday',
    postingTimes: '2 Posting Times',
  },
  {
    dayName: 'Sunday',
    postingTimes: '3 Posting Times',
  },
];

storiesOf('Schedule')
  .addDecorator(checkA11y)
  .add('default', () => (
    <Schedule day={days} />
  ));
