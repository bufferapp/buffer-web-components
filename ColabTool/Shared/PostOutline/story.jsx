import React from 'react';
import {
  storiesOf,
  action,
} from '@kadira/storybook';
import {
  Image,
  LinkifiedText,
} from '@bufferapp/components';
import PostOutline from './index';
import style from './style.css';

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
  <div className={style['post-content']}>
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

storiesOf('PostOutline')
  .add('default', () => (
    <PostOutline
    	children={children}
    	profile={profile}
    	onMouseEnter={action('mouse-enter')}
    	onMouseLeave={action('mouse-leave')}
    	onApproveClick={action('approve-click')}
    	onCancelConfirmClick={action('cancel-confirm-click')}
    	onDeleteClick={action('delete-click')}
    	onDeleteConfirmClick={action('delete-confirm-click')}
    	onEditClick={action('edit-click')}
      postType={postType}
    />
  ));