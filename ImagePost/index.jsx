import React from 'react';
import {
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
      <Card>
        Buttons
      </Card>
    </div>
  </div>;

export default ImagePost;
