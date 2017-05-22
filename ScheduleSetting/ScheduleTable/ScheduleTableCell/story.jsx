import React from 'react';
import { storiesOf } from '@kadira/storybook';
import { checkA11y } from 'storybook-addon-a11y';
import ScheduleTableCell from './index';

const time = '09:21';

storiesOf('ScheduleTableCell')
  .addDecorator(checkA11y)
  .add('default', () => (
    <ScheduleTableCell time={time} />
  ))
  .add('isHover', () => (
    <ScheduleTableCell isHover time={time} />
  ));
