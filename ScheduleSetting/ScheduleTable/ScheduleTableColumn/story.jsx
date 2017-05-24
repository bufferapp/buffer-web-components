import React from 'react';
import { storiesOf } from '@kadira/storybook';
import { checkA11y } from 'storybook-addon-a11y';
import ScheduleTableColumn from './index';

const dayName = 'Monday';
const times = [
  '09:21',
  '11:55',
];
const timesEmpty = [];

storiesOf('ScheduleTableColumn')
  .addDecorator(checkA11y)
  .add('default', () => (
    <ScheduleTableColumn
      dayName={dayName}
      times={times}
    />
  ))
  .add('withoutTimes', () => (
    <ScheduleTableColumn
      dayName={dayName}
      times={timesEmpty}
    />
  ));
