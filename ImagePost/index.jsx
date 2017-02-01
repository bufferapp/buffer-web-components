import React from 'react';
import {
  Button,
  Card,
  Text,
} from '@bufferapp/components';
import style from './style.css';

const ImagePost = () =>
  <div>
    <Text>Image Post</Text>
    <div className={style['post-container']}>
      <div className={style.post}>
        <Card>
          Post
        </Card>
      </div>
      <div className={style['button-panel']}>
        <Button>Approve Post</Button>
        <div className={style['bottom-button']}>
          <Button secondary>Move to Drafts</Button>
        </div>
      </div>
    </div>
  </div>;

export default ImagePost;
