import React from 'react';
import {
  storiesOf,
} from '@kadira/storybook';
import { checkA11y } from 'storybook-addon-a11y';
import HoverableText from './index';

console.log('HoverableText', HoverableText);

storiesOf('HoverableText')
  .addDecorator(checkA11y)
  .add('default', () => (
    <HoverableText />
  ));
