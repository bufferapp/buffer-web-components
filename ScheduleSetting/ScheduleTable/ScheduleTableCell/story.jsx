import React from 'react';
import {
  action,
  storiesOf,
} from '@kadira/storybook';
import { checkA11y } from 'storybook-addon-a11y';
import ScheduleTableCell from './index';

const time = {
  value: {
    hours: 19,
    minutes: 41,
  },
  onChange: action('on-change'),
};

storiesOf('ScheduleTableCell')
  .addDecorator(checkA11y)
  .add('default', () => (
    <ScheduleTableCell select24Hours time={time} />
  ))
  .add('select24Hours is false', () => (
    <ScheduleTableCell select24Hours={false} time={time} />
  ));
