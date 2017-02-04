import React, { PropTypes } from 'react';
import {
  Card,
  Image,
  LinkifiedText,
} from '@bufferapp/components';
import style from './style.css';
import PostButtonPanel from '../Shared/PostButtonPanel';
import PostDetails from '../Shared/PostDetails';
import PostOutline from '../Shared/PostOutline';

const ImagePost = ({
  isConfirmingDelete,
  isDeleting,
  isWorking,
  hovered,
  imageSrc,
  links,
  manager,
  onApproveClick,
  onCancelConfirmClick,
  onDeleteClick,
  onDeleteConfirmClick,
  onEditClick,
  onMouseEnter,
  onMouseLeave,
  profile,
  text,
}) => {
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

  return (
    <PostOutline
      children={children}
      isConfirmingDelete={isConfirmingDelete}
      isDeleting={isDeleting}
      isWorking={isWorking}
      hovered={hovered}
      imageSrc={imageSrc}
      links={links}
      manager={manager}
      onApproveClick={onApproveClick}
      onCancelConfirmClick={onCancelConfirmClick}
      onDeleteClick={onDeleteClick}
      onDeleteConfirmClick={onDeleteConfirmClick}
      onEditClick={onEditClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      profile={profile}
      postType={'image'}
      text={text}
    />
  );
};

ImagePost.propTypes = {
  isConfirmingDelete: PropTypes.bool,
  isDeleting: PropTypes.bool,
  isWorking: PropTypes.bool,
  hovered: PropTypes.bool,
  imageSrc: PropTypes.string.isRequired,
  links: PropTypes.arrayOf(
    PropTypes.shape({
      rawString: PropTypes.string,
      displayString: PropTypes.string,
      expandedUrl: PropTypes.string,
      indices: PropTypes.arrayOf(React.PropTypes.number),
    }),
  ).isRequired,
  manager: PropTypes.bool,
  onApproveClick: PropTypes.func.isRequired,
  onCancelConfirmClick: PropTypes.func.isRequired,
  onDeleteClick: PropTypes.func.isRequired,
  onDeleteConfirmClick: PropTypes.func.isRequired,
  onEditClick: PropTypes.func.isRequired,
  onMouseEnter: PropTypes.func.isRequired,
  onMouseLeave: PropTypes.func.isRequired,
  profile: PropTypes.shape({
    name: PropTypes.string,
    avatarUrl: PropTypes.string,
    email: PropTypes.string,
  }).isRequired,
  text: PropTypes.string.isRequired,
};

ImagePost.defaultProps = {
  isConfirmingDelete: false,
  isDeleting: false,
  isWorking: false,
  hovered: false,
  manager: false,
};

export default ImagePost;
