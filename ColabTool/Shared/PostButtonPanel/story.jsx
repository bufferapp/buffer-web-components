import React from 'react';
import { storiesOf } from '@kadira/storybook';
import PostButtonPanel from './index';

storiesOf('PostButtonPanel')
  .add('member', () => (
    <PostButtonPanel />
  ))
  .add('member, working', () => (
    <PostButtonPanel working />
  ))
  .add('manager', () => (
    <PostButtonPanel manager />
  ))
  .add('manager, working', () => (
    <PostButtonPanel manager working />
  ))
  .add('disabled', () => (
    <PostButtonPanel disabled />
  ));
