import React from 'react';
import {
  Button,
  Card,
  Icon,
  Image,
  LinkifiedText,
  Text,
} from '@bufferapp/components';
import style from './style.css';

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
              width={'220px'}
              border={'rounded'}
            />
          </div>
        </div>
        <div className={style['post-details']}>
          <div className={style['post-source']}>
            <span className={style['post-icon']}>
              <Icon type={'image'} size={'small'} />
            </span>
            <Text size={'small'}>via web</Text>
          </div>
          <div>
            <span className={style['post-details-author-image']}>
              <Image
                alt={'Ash'}
                src={'https://buffer-uploads.s3.amazonaws.com/510521020a19000b6a00001e/a476fed03b1de4e06563d6063d7d3ee0.jpg'}
                height={'16px'}
                width={'16px'}
                border={'circle'}
              />
            </span>
            <Text size={'small'}>ash@buffer.com</Text>
          </div>
        </div>
      </Card>
    </div>
    <div className={style['button-panel']}>
      <Button fillContainer>Approve Post</Button>
      <div className={style['bottom-button']}>
        <Button secondary fillContainer>Move to Drafts</Button>
      </div>
    </div>
  </div>;

export default ImagePost;
