import React from 'react';
import {
  Card,
  Icon,
  Image,
  LinkifiedText,
  Text,
} from '@bufferapp/components';
import style from './style.css';
import PostButtonPanel from '../Shared/PostButtonPanel';
import PostDetails from '../Shared/PostDetails';

const ImagePost = () =>
  <div className={style['post-container']}>
    <div className={style.post}>
      <Card noPadding>
        <div className={style['post-content']}>
          <LinkifiedText
            links={[{
              rawString: 'http://buff.ly/1LTbUqv',
              displayString: 'http://buff.ly/1LTbUqv',
              url: 'https://austinstartups.com/what-is-a-product-designer-who-cares-eb38fc7afa7b#.i3r34a75x',
              indices: [74, 96],
            }]}
          >
            {'What is a Product Designer? An awesome story by @jgadapee over on Medium! http://buff.ly/1LTbUqv'}
          </LinkifiedText>
          <div>
            <Image
              src={'https://cdn-images-1.medium.com/max/2000/1*1Kua7bNJfvLlTxWqgxVKfw.jpeg'}
              width={'15em'}
              border={'rounded'}
            />
          </div>
        </div>
        <PostDetails
          onCancelConfirmClick={() => {}}
          onDeleteClick={() => {}}
          onDeleteConfirmClick={() => {}}
          onEditClick={() => {}}
          profile={{
            name: 'Ash',
            avatarUrl: 'https://buffer-uploads.s3.amazonaws.com/510521020a19000b6a00001e/a476fed03b1de4e06563d6063d7d3ee0.jpg',
            email: 'ash@buffer.com',
          }}
          postType={'image'}
        />
      </Card>
    </div>
    <PostButtonPanel />
  </div>;

export default ImagePost;
