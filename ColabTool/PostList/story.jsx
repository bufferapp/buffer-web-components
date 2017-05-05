import React from 'react';
import {
  storiesOf,
  action,
} from '@kadira/storybook';
import { checkA11y } from 'storybook-addon-a11y';
import PostList from './index';
import posts from './postData';

storiesOf('PostList')
  .addDecorator(checkA11y)
  .add('default', () => (
    <PostList
      posts={posts}
      handleClickApprove={action('handleClickApprove')}
      handleDeleteCancel={action('handleDeleteCancel')}
      handleClickDelete={action('handleClickDelete')}
      handleConfirmDelete={action('handleConfirmDelete')}
      onEditClick={action('onEditClick')}
      handleRescheduleClick={action('handleRescheduleClick')}
    />
  ));
