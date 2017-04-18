import React from 'react';
import {
  storiesOf,
} from '@kadira/storybook';
import { Provider } from 'react-redux';
import { checkA11y } from 'storybook-addon-a11y';
import DateTimeForm from './index';

const mockStore = state => ({
  default: () => {},
  dispatch: () => {},
  getState: () => ({ ...state }),
  subscribe: () => {},
});

storiesOf('DateTimeForm')
  .addDecorator(checkA11y)
  .addDecorator(getStory =>
    <Provider store={mockStore({})}>
      {getStory()}
    </Provider>,
  )
  .add('default', () => (
    <DateTimeForm />
  ));
