import React from 'react';
import {
  storiesOf,
  action,
} from '@kadira/storybook';
import { linkTo } from '@kadira/storybook-addon-links';
import {
  Image,
  LinkifiedText,
} from '@bufferapp/components';
import Post from './index';
import style from './style.css';
import imageStyle from '../../ImagePost/style.css';

const profile = {
  name: 'Ash',
  avatarUrl: 'https://buffer-uploads.s3.amazonaws.com/510521020a19000b6a00001e/a476fed03b1de4e06563d6063d7d3ee0.jpg',
  email: 'ash@buffer.com',
};

const links = [{
  rawString: 'http://buff.ly/1LTbUqv',
  displayString: 'http://buff.ly/1LTbUqv',
  url: 'https://austinstartups.com/what-is-a-product-designer-who-cares-eb38fc7afa7b#.i3r34a75x',
  indices: [74, 96],
}];

const text = 'What is a Product Designer? An awesome story by @jgadapee over on Medium! http://buff.ly/1LTbUqv';

const imageSrc = 'https://cdn-images-1.medium.com/max/2000/1*1Kua7bNJfvLlTxWqgxVKfw.jpeg';

const postType = 'image';

const children = (
  <div className={imageStyle['post-content']}>
    <span className={style['post-content-text']}>
      <LinkifiedText
        links={links}
      >
        {text}
      </LinkifiedText>
    </span>
    <div>
      <Image
        src={imageSrc}
        width={'15em'}
        border={'rounded'}
      />
    </div>
  </div>
);

storiesOf('Post')
  .add('default', () => (
    <Post
    	children={children}
    	profile={profile}
    	onMouseEnter={linkTo('Post', 'hovered')}
    	onMouseLeave={linkTo('Post', 'default')}
    	onApproveClick={linkTo('Post', 'isWorking')}
    	onCancelConfirmClick={linkTo('Post', 'hovered')}
    	onDeleteClick={linkTo('Post', 'isConfirmingDelete')}
    	onDeleteConfirmClick={linkTo('Post', 'isDeleting')}
    	onEditClick={action('edit-click')}
      postType={postType}
    />
  ))
  .add('manager', () => (
    <Post
      children={children}
      onMouseEnter={action('on-mouse-enter')}
      onMouseLeave={action('on-mouse-leave')}
      onApproveClick={linkTo('Post', 'isWorkingManager')}
      onCancelConfirmClick={action('cancel-confirm-click')}
      onDeleteClick={action('delete-click')}
      onDeleteConfirmClick={action('delete-confirm-click')}
      onEditClick={action('edit-click')}
      manager
      postType={postType}
      profile={profile}
    />
  ))
  .add('hovered', () => (
    <Post
      children={children}
      hovered
      onMouseEnter={linkTo('Post', 'hovered')}
      onMouseLeave={linkTo('Post', 'default')}
      onApproveClick={linkTo('Post', 'isWorking')}
      onCancelConfirmClick={linkTo('Post', 'hovered')}
      onDeleteClick={linkTo('Post', 'isConfirmingDelete')}
      onDeleteConfirmClick={linkTo('Post', 'isDeleting')}
      onEditClick={action('edit-click')}
      postType={postType}
      profile={profile}
    />
  ))
  .add('isConfirmingDelete', () => (
    <Post
      children={children}
      isConfirmingDelete
      onMouseEnter={linkTo('Post', 'hovered')}
      onMouseLeave={linkTo('Post', 'default')}
      onApproveClick={linkTo('Post', 'isWorking')}
      onCancelConfirmClick={linkTo('Post', 'hovered')}
      onDeleteClick={linkTo('Post', 'isConfirmingDelete')}
      onDeleteConfirmClick={linkTo('Post', 'isDeleting')}
      onEditClick={action('edit-click')}
      postType={postType}
      profile={profile}
    />
  ))
  .add('isDeleting', () => (
    <Post
      children={children}
      isDeleting
      onMouseEnter={linkTo('Post', 'hovered')}
      onMouseLeave={linkTo('Post', 'default')}
      onApproveClick={linkTo('Post', 'isWorking')}
      onCancelConfirmClick={linkTo('Post', 'hovered')}
      onDeleteClick={linkTo('Post', 'isConfirmingDelete')}
      onDeleteConfirmClick={linkTo('Post', 'isDeleting')}
      onEditClick={action('edit-click')}
      postType={postType}
      profile={profile}
    />
  ))
  .add('isWorking', () => (
    <Post
      children={children}
      isWorking
      onMouseEnter={linkTo('Post', 'hovered')}
      onMouseLeave={linkTo('Post', 'default')}
      onApproveClick={linkTo('Post', 'isWorking')}
      onCancelConfirmClick={linkTo('Post', 'hovered')}
      onDeleteClick={linkTo('Post', 'isConfirmingDelete')}
      onDeleteConfirmClick={linkTo('Post', 'isDeleting')}
      onEditClick={action('edit-click')}
      postType={postType}
      profile={profile}
    />
  ))
  .add('isWorkingManager', () => (
    <Post
      children={children}
      manager
      onMouseEnter={linkTo('Post', 'hovered')}
      onMouseLeave={linkTo('Post', 'default')}
      onApproveClick={linkTo('Post', 'isWorking')}
      onCancelConfirmClick={linkTo('Post', 'hovered')}
      onDeleteClick={linkTo('Post', 'isConfirmingDelete')}
      onDeleteConfirmClick={linkTo('Post', 'isDeleting')}
      onEditClick={action('edit-click')}
      isWorking
      postType={postType}
      profile={profile}
    />
  ));