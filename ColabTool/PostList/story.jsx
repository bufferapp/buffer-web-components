import React from 'react';
import {
  storiesOf,
} from '@kadira/storybook';
import { checkA11y } from 'storybook-addon-a11y';
import PostList from './index';
import posts from './postListExample';

storiesOf('PostList')
  .addDecorator(checkA11y)
  .add('default', () => (
    <PostList posts={posts} />
  ));
