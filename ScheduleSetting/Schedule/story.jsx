import React from 'react';
import { storiesOf } from '@kadira/storybook';
import { checkA11y } from 'storybook-addon-a11y';
import Schedule from './index';

storiesOf('Schedule')
  .addDecorator(checkA11y)
  .add('default', () => (
    <Schedule />
  ));
