import React from 'react';
import {
  storiesOf,
} from '@kadira/storybook';
import { checkA11y } from 'storybook-addon-a11y';
import DateTimeForm from './index';

storiesOf('DateTimeForm')
  .addDecorator(checkA11y)
  .add('default', () => (
    <DateTimeForm />
  ));
