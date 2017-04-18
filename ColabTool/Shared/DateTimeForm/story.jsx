import React from 'react';
import {
  action,
  storiesOf,
} from '@kadira/storybook';
import { createStore, combineReducers } from 'redux';
import { Provider } from 'react-redux';
import { reducer as formReducer } from 'redux-form';
import { checkA11y } from 'storybook-addon-a11y';
import DateTimeForm from './index';

const store = createStore(combineReducers({ form: formReducer }));

storiesOf('DateTimeForm')
  .addDecorator(checkA11y)
  .addDecorator(getStory =>
    <Provider store={store}>
      {getStory()}
    </Provider>,
  )
  .add('DateTimeForm', () => ( // names with DateTimeForm are ignored for now
    <DateTimeForm
      onSubmit={action('on-submit')}
    />
  ))
  .add('DateTimeForm timezone label', () => (
    <DateTimeForm
      onSubmit={action('on-submit')}
      timezoneLabel={'Europe: London'}
    />
  ));
