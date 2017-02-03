import React from 'react';
import {
  storiesOf,
  action,
} from '@kadira/storybook';
import { linkTo } from '@kadira/storybook-addon-links';
import ImagePost from './index';

const links = [{
  rawString: 'http://buff.ly/1LTbUqv',
  displayString: 'http://buff.ly/1LTbUqv',
  url: 'https://austinstartups.com/what-is-a-product-designer-who-cares-eb38fc7afa7b#.i3r34a75x',
  indices: [74, 96],
}];

const text = 'What is a Product Designer? An awesome story by @jgadapee over on Medium! http://buff.ly/1LTbUqv';

const profile = {
  name: 'Ash',
  avatarUrl: 'https://buffer-uploads.s3.amazonaws.com/510521020a19000b6a00001e/a476fed03b1de4e06563d6063d7d3ee0.jpg',
  email: 'ash@buffer.com',
};

const imageSrc = 'https://cdn-images-1.medium.com/max/2000/1*1Kua7bNJfvLlTxWqgxVKfw.jpeg';

storiesOf('ImagePost')
  .add('default', () => (
    <ImagePost
      imageSrc={imageSrc}
      links={links}
      profile={profile}
      text={text}
      onMouseEnter={linkTo('ImagePost', 'isHovering')}
      onMouseLeave={linkTo('ImagePost', 'default')}
      onApproveClick={action('approve-click')}
      onCancelConfirmClick={linkTo('ImagePost', 'isHovering')}
      onDeleteClick={linkTo('ImagePost', 'isConfirmingDelete')}
      onDeleteConfirmClick={linkTo('ImagePost', 'isDeleting')}
      onEditClick={action('edit-click')}
    />
  ))
  .add('manager', () => (
    <ImagePost
      imageSrc={imageSrc}
      links={links}
      profile={profile}
      text={text}
      onMouseEnter={linkTo('ImagePost', 'isHovering')}
      onMouseLeave={linkTo('ImagePost', 'default')}
      onApproveClick={action('approve-click')}
      onCancelConfirmClick={action('cancel-confirm-click')}
      onDeleteClick={action('delete-click')}
      onDeleteConfirmClick={action('delete-confirm-click')}
      onEditClick={action('edit-click')}
      manager
    />
  ))
  .add('isHovering', () => (
    <ImagePost
      imageSrc={imageSrc}
      links={links}
      profile={profile}
      text={text}
      onMouseEnter={linkTo('ImagePost', 'isHovering')}
      onMouseLeave={linkTo('ImagePost', 'default')}
      onApproveClick={action('approve-click')}
      onCancelConfirmClick={linkTo('ImagePost', 'isHovering')}
      onDeleteClick={linkTo('ImagePost', 'isConfirmingDelete')}
      onDeleteConfirmClick={linkTo('ImagePost', 'isDeleting')}
      onEditClick={action('edit-click')}
      isHovering
    />
  ))
  .add('isConfirmingDelete', () => (
    <ImagePost
      imageSrc={imageSrc}
      links={links}
      profile={profile}
      text={text}
      onMouseEnter={linkTo('ImagePost', 'isHovering')}
      onMouseLeave={linkTo('ImagePost', 'default')}
      onApproveClick={action('approve-click')}
      onCancelConfirmClick={linkTo('ImagePost', 'isHovering')}
      onDeleteClick={linkTo('ImagePost', 'isConfirmingDelete')}
      onDeleteConfirmClick={linkTo('ImagePost', 'isDeleting')}
      onEditClick={action('edit-click')}
      isConfirmingDelete
    />
  ))
  .add('isDeleting', () => (
    <ImagePost
      imageSrc={imageSrc}
      links={links}
      profile={profile}
      text={text}
      onMouseEnter={linkTo('ImagePost', 'isHovering')}
      onMouseLeave={linkTo('ImagePost', 'default')}
      onApproveClick={action('approve-click')}
      onCancelConfirmClick={linkTo('ImagePost', 'isHovering')}
      onDeleteClick={linkTo('ImagePost', 'isConfirmingDelete')}
      onDeleteConfirmClick={linkTo('ImagePost', 'isDeleting')}
      onEditClick={action('edit-click')}
      isDeleting
    />
  ));
