import React from 'react';
import { storiesOf } from '@kadira/storybook';
import PostDetails from './index';

const profile = {
  name: 'Ash',
  avatarUrl: 'https://buffer-uploads.s3.amazonaws.com/510521020a19000b6a00001e/a476fed03b1de4e06563d6063d7d3ee0.jpg',
  email: 'ash@buffer.com',
};

storiesOf('PostDetails')
  .add('default', () => (
    <PostDetails profile={profile} postType={'image'} />
  ))
  .add('isHovered', () => (
    <PostDetails profile={profile} postType={'image'} isHovered />
  ))
  .add('postType=link', () => (
    <PostDetails profile={profile} postType={'link'} />
  ));
