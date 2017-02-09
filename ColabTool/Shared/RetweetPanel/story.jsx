import React from 'react';
import { storiesOf } from '@kadira/storybook';
import RetweetPanel from './index';

storiesOf('RetweetPanel')
  .add('member', () => (
    <RetweetPanel />
  ));
