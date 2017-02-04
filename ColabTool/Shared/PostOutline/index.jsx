import React, { PropTypes } from 'react';
import {
  Card,
} from '@bufferapp/components';
import style from './style.css';
import PostButtonPanel from '../PostButtonPanel';
import PostDetails from '../PostDetails';

const PostOutline = ({
  children,
  isConfirmingDelete,
  isDeleting,
  isWorking,
  hovered,
  manager,
  onApproveClick,
  onCancelConfirmClick,
  onDeleteClick,
  onDeleteConfirmClick,
  onEditClick,
  onMouseEnter,
  onMouseLeave,
  postType,
  profile,
}) =>
  <div className={style['post-container']}>
    <div className={style.post}>
      <Card
        hovered={hovered}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        noPadding
      >
        {children}
        <PostDetails
          isDeleting={isDeleting}
          isConfirmingDelete={isConfirmingDelete}
          hovered={hovered}
          onCancelConfirmClick={onCancelConfirmClick}
          onDeleteClick={onDeleteClick}
          onDeleteConfirmClick={onDeleteConfirmClick}
          onEditClick={onEditClick}
          profile={profile}
          postType={postType}
        />
      </Card>
    </div>
    <PostButtonPanel
      disabled={hovered || isConfirmingDelete || isDeleting}
      manager={manager}
      onApproveClick={onApproveClick}
      isWorking={isWorking}
    />
  </div>;

PostOutline.propTypes = {
  children: PropTypes.node.isRequired,
  isConfirmingDelete: PropTypes.bool,
  isDeleting: PropTypes.bool,
  isWorking: PropTypes.bool,
  hovered: PropTypes.bool,
  manager: PropTypes.bool,
  onApproveClick: PropTypes.func.isRequired,
  onCancelConfirmClick: PropTypes.func.isRequired,
  onDeleteClick: PropTypes.func.isRequired,
  onDeleteConfirmClick: PropTypes.func.isRequired,
  onEditClick: PropTypes.func.isRequired,
  onMouseEnter: PropTypes.func.isRequired,
  onMouseLeave: PropTypes.func.isRequired,
  postType: PropTypes.oneOf(['image', 'link']).isRequired,
  profile: PropTypes.shape({
    name: PropTypes.string,
    avatarUrl: PropTypes.string,
    email: PropTypes.string,
  }).isRequired,
};

PostOutline.defaultProps = {
  isConfirmingDelete: false,
  isDeleting: false,
  isWorking: false,
  hovered: false,
  manager: false,
};

export default PostOutline;