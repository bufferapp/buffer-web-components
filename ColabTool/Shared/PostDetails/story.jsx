import React from 'react';
import {
  storiesOf,
  action,
} from '@kadira/storybook';
import PostDetails from './index';

const profile = {
  name: 'Ash',
  avatarUrl: 'https://buffer-uploads.s3.amazonaws.com/510521020a19000b6a00001e/a476fed03b1de4e06563d6063d7d3ee0.jpg',
  email: 'ash@buffer.com',
};

storiesOf('PostDetails')
  .add('default', () => (
    <PostDetails
      onDeleteClick={action('delete-click')}
      onDeleteConfirmClick={action('delete-confirm-click')}
      onEditClick={action('edit-click')}
      profile={profile}
      postType={'image'}
    />
  ))
  .add('isHovered', () => (
    <PostDetails
      onDeleteClick={action('delete-click')}
      onDeleteConfirmClick={action('delete-confirm-click')}
      onEditClick={action('edit-click')}
      postType={'image'}
      profile={profile}
      isHovered
    />
  ))
  .add('postType=link', () => (
    <PostDetails
      onDeleteClick={action('delete-click')}
      onDeleteConfirmClick={action('delete-confirm-click')}
      onEditClick={action('edit-click')}
      profile={profile}
      postType={'link'}
    />
  ))
  .add('isConfirmingDelete', () => (
    <PostDetails
      onDeleteClick={action('delete-click')}
      onDeleteConfirmClick={action('delete-confirm-click')}
      onEditClick={action('edit-click')}
      postType={'image'}
      profile={profile}
      isHovered
      isConfirmingDelete
    />
  ));
