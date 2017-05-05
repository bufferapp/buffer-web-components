import React from 'react';
import {
  storiesOf,
  action,
} from '@kadira/storybook';
import { checkA11y } from 'storybook-addon-a11y';
import PostList from './index';
import {
  posts,
  linkPosts,
  missingTypePosts,
  imagePosts,
  multipleImagePosts,
  videoPosts,
} from './postData';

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
  ))
  .add('missing type', () => (
    <PostList
      posts={missingTypePosts}
      handleClickApprove={action('handleClickApprove')}
      handleDeleteCancel={action('handleDeleteCancel')}
      handleClickDelete={action('handleClickDelete')}
      handleConfirmDelete={action('handleConfirmDelete')}
      onEditClick={action('onEditClick')}
      handleRescheduleClick={action('handleRescheduleClick')}
    />
  ))
  .add('link posts', () => (
    <PostList
      posts={linkPosts}
      handleClickApprove={action('handleClickApprove')}
      handleDeleteCancel={action('handleDeleteCancel')}
      handleClickDelete={action('handleClickDelete')}
      handleConfirmDelete={action('handleConfirmDelete')}
      onEditClick={action('onEditClick')}
      handleRescheduleClick={action('handleRescheduleClick')}
    />
  ))
  .add('image posts', () => (
    <PostList
      posts={imagePosts}
      handleClickApprove={action('handleClickApprove')}
      handleDeleteCancel={action('handleDeleteCancel')}
      handleClickDelete={action('handleClickDelete')}
      handleConfirmDelete={action('handleConfirmDelete')}
      onEditClick={action('onEditClick')}
      handleRescheduleClick={action('handleRescheduleClick')}
    />
  ))
  .add('multiple image posts', () => (
    <PostList
      posts={multipleImagePosts}
      handleClickApprove={action('handleClickApprove')}
      handleDeleteCancel={action('handleDeleteCancel')}
      handleClickDelete={action('handleClickDelete')}
      handleConfirmDelete={action('handleConfirmDelete')}
      onEditClick={action('onEditClick')}
      handleRescheduleClick={action('handleRescheduleClick')}
    />
  ))
  .add('video posts', () => (
    <PostList
      posts={videoPosts}
      handleClickApprove={action('handleClickApprove')}
      handleDeleteCancel={action('handleDeleteCancel')}
      handleClickDelete={action('handleClickDelete')}
      handleConfirmDelete={action('handleConfirmDelete')}
      onEditClick={action('onEditClick')}
      handleRescheduleClick={action('handleRescheduleClick')}
    />
  ));
