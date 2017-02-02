import React, { PropTypes } from 'react';
import {
  Icon,
  Image,
  Text,
} from '@bufferapp/components';
import style from './style.css';

const renderHovered = () =>
  <div>
    <span className={style['post-icon']}>
      <Icon type={'x'} size={'small'} />
    </span>
    <Text size={'small'}>Delete Post</Text>
    <span className={style['post-icon-edit']}>
      <Icon type={'edit'} size={'small'} />
    </span>
    <Text size={'small'}>Edit Post</Text>
  </div>;

const renderDefault = () =>
  <div>
    <span className={style['post-icon']}>
      <Icon type={'image'} size={'small'} />
    </span>
    <Text size={'small'}>via web</Text>
  </div>;


const PostDetails = ({ isHovered }) =>
  <div className={style['post-details']}>
    <div className={style['post-source']}>
      {isHovered ? renderHovered() : renderDefault()}
    </div>
    <div className={style['post-author']}>
      <span className={style['post-details-author-image']}>
        <Image
          alt={'Ash'}
          src={'https://buffer-uploads.s3.amazonaws.com/510521020a19000b6a00001e/a476fed03b1de4e06563d6063d7d3ee0.jpg'}
          width={'1em'}
          border={'circle'}
        />
      </span>
      <Text size={'small'}>ash@buffer.com</Text>
    </div>
  </div>;

PostDetails.propTypes = {
  isHovered: PropTypes.boolean,
};

PostDetails.defaultProps = {
  isHovered: false,
};

export default PostDetails;
