import React from 'react';
import {
  storiesOf,
} from '@kadira/storybook';
import { checkA11y } from 'storybook-addon-a11y';
import PostList from './index';
import drafts from './draftData';
import profile from './profileData';
import user from './userData';

storiesOf('PostList')
  .addDecorator(checkA11y)
  .add('default', () => (
    <PostList
      posts={drafts}
      profile={profile}
      user={user}
    />
  ));
