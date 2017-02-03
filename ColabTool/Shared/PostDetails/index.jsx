import React, { PropTypes } from 'react';
import {
  Button,
  Icon,
  Image,
  Text,
} from '@bufferapp/components';
import style from './style.css';

const renderHovered = ({
  isConfirmingDelete, // eslint-disable-line react/prop-types
  onDeleteClick, // eslint-disable-line react/prop-types
  onEditClick, // eslint-disable-line react/prop-types
  onDeleteConfirmClick, // eslint-disable-line react/prop-types
}) =>
  <div>
    <Button onClick={isConfirmingDelete ? onDeleteConfirmClick : onDeleteClick} noStyle>
      <span className={isConfirmingDelete ? style['post-confirming-delete'] : undefined}>
        <span className={style['post-icon']}>
          <Icon type={'x'} size={'small'} />
        </span>
        <Text size={'small'}>{ isConfirmingDelete ? 'Confirm Delete' : 'Delete Post' }</Text>
      </span>
    </Button>
    <span className={style['post-button-last']}>
      <Button onClick={onEditClick} noStyle>
        <span className={style['post-icon']}>
          <Icon type={'edit'} size={'small'} />
        </span>
        <Text size={'small'}>Edit Post</Text>
      </Button>
    </span>
  </div>;

const renderDefault = postType =>
  <div>
    <span className={style['post-icon']}>
      <Icon type={postType} size={'small'} />
    </span>
    <Text size={'small'}>via web</Text>
  </div>;


const PostDetails = ({
  isHovered,
  isConfirmingDelete,
  onDeleteClick,
  onDeleteConfirmClick,
  onEditClick,
  profile,
  postType,
}) =>
  <div className={style['post-details']}>
    <div className={style['post-source']}>
      {isHovered ? renderHovered({
        isConfirmingDelete,
        onDeleteClick,
        onEditClick,
        onDeleteConfirmClick,
      }) : renderDefault(postType)}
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
  isConfirmingDelete: PropTypes.bool,
  isHovered: PropTypes.bool,
  onDeleteClick: PropTypes.func.isRequired,
  onDeleteConfirmClick: PropTypes.func.isRequired,
  onEditClick: PropTypes.func.isRequired,
  profile: PropTypes.shape({
    name: PropTypes.string,
    avatarUrl: PropTypes.string,
    email: PropTypes.string,
  }).isRequired,
  postType: PropTypes.oneOf(['image', 'link']).isRequired,
};

PostDetails.defaultProps = {
  isConfirmingDelete: false,
  isHovered: false,
};

export default PostDetails;
