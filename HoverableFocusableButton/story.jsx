import React from 'react';
import {
  action,
  storiesOf,
} from '@kadira/storybook';
import { checkA11y } from 'storybook-addon-a11y';
import HoverableFocusableButton from './index';

storiesOf('HoverableFocusableButton')
  .addDecorator(checkA11y)
  .add('default', () => (
    <HoverableFocusableButton onClick={action('on-click')}>
      Hoverable + Focusable
    </HoverableFocusableButton>
  ));
