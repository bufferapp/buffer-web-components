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

const renderDefault = postType =>
  <div>
    <span className={style['post-icon']}>
      <Icon type={postType} size={'small'} />
    </span>
    <Text size={'small'}>via web</Text>
  </div>;


const PostDetails = ({ isHovered, profile, postType }) =>
  <div className={style['post-details']}>
    <div className={style['post-source']}>
      {isHovered ? renderHovered() : renderDefault(postType)}
    </div>
    <div className={style['post-author']}>
      <span className={style['post-details-author-image']}>
        <Image
          alt={profile.name}
          src={profile.avatarUrl}
          width={'1em'}
          border={'circle'}
        />
      </span>
      <Text size={'small'}>{profile.email}</Text>
    </div>
  </div>;

PostDetails.propTypes = {
  isHovered: PropTypes.boolean,
  profile: PropTypes.shape({
    name: PropTypes.string,
    avatarUrl: PropTypes.string,
    email: PropTypes.string,
  }).isRequired,
  postType: PropTypes.oneOf(['image', 'link']).isRequired,
};

PostDetails.defaultProps = {
  isHovered: false,
};

export default PostDetails;
