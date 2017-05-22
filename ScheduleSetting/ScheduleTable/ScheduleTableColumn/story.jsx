import React from 'react';
import { storiesOf } from '@kadira/storybook';
import { checkA11y } from 'storybook-addon-a11y';
import ScheduleTableColumn from './index';

const dayName = 'Monday';
const postingTimesTotal = 5;
const times = [
  '09:21',
  '11:55',
  '14:12',
  '16:25',
  '20:10',
];

storiesOf('ScheduleTableColumn')
  .addDecorator(checkA11y)
  .add('default', () => (
    <ScheduleTableColumn
      dayName={dayName}
      postingTimesTotal={postingTimesTotal}
      times={times}
    />
  ));
