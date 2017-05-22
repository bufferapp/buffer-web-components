import React from 'react';
import {
  storiesOf,
} from '@kadira/storybook';
import { checkA11y } from 'storybook-addon-a11y';
import HoverableButton from './index';

storiesOf('HoverableButton')
  .addDecorator(checkA11y)
  .add('default', () => (
    <HoverableButton />
  ));
