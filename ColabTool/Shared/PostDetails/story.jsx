import React from 'react';
import { storiesOf } from '@kadira/storybook';
import PostDetails from './index';

storiesOf('PostDetails')
  .add('default', () => (
    <PostDetails />
  ))
  .add('isHovered', () => (
    <PostDetails isHovered />
  ));
