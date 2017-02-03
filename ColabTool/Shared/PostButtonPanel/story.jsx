import React from 'react';
import { storiesOf, action } from '@kadira/storybook';
import { linkTo } from '@kadira/storybook-addon-links';
import PostButtonPanel from './index';

storiesOf('PostButtonPanel')
  .add('member', () => (
    <PostButtonPanel
      onApproveClick={linkTo('PostButtonPanel', 'member, working')}
    />
  ))
  .add('member, working', () => (
    <PostButtonPanel
      onApproveClick={action('approve-click')}
      working
    />
  ))
  .add('manager', () => (
    <PostButtonPanel
      onApproveClick={linkTo('PostButtonPanel', 'manager, working')}
      manager
    />
  ))
  .add('manager, working', () => (
    <PostButtonPanel
      onApproveClick={action('approve-click')}
      manager
      working
    />
  ))
  .add('disabled', () => (
    <PostButtonPanel
      onApproveClick={action('approve-click')}
      disabled
    />
  ));
