import React, { PropTypes } from 'react';
import {
  List,
} from '@bufferapp/components';
import TextPost from '../TextPost';
import ImagePost from '../ImagePost';
import MultipleImagesPost from '../MultipleImagesPost';
import LinkPost from '../LinkPost';
import VideoPost from '../VideoPost';
import styles from './style.css';

/* eslint-disable react/prop-types */

const renderPost = ({
  post,
  handleClickApprove,
  handleDeleteCancel,
  handleClickDelete,
  handleConfirmDelete,
  onEditClick,
  handleRescheduleClick,
}) => {
  const postWithEventHandlers = {
    ...post,
    onApproveClick: () => handleClickApprove({ post }),
    onCancelConfirmClick: () => handleDeleteCancel({ post }),
    onDeleteClick: () => handleClickDelete({ post }),
    onDeleteConfirmClick: () => handleConfirmDelete({ post }),
    onEditClick: () => onEditClick({ post }),
    onRescheduleClick: e => handleRescheduleClick({ post, target: e.target }),
  };
  switch (post.type) {
    case 'text':
      return (<TextPost {...postWithEventHandlers} />);
    case 'image':
      return (<ImagePost {...postWithEventHandlers} />);
    case 'multipleImage':
      return (<MultipleImagesPost {...postWithEventHandlers} />);
    case 'link':
      return (<LinkPost {...postWithEventHandlers} />);
    case 'video':
      return (<VideoPost {...postWithEventHandlers} />);
    default:
      return (<TextPost {...postWithEventHandlers} />);
  }
};

/* eslint-enable react/prop-types */

const PostList = ({
  posts,
  handleClickApprove,
  handleDeleteCancel,
  handleClickDelete,
  handleConfirmDelete,
  onEditClick,
  handleRescheduleClick,
}) =>
  <List
    items={posts.map(post =>
      <div className={styles.post}>
        {
          renderPost({
            post,
            handleClickApprove,
            handleDeleteCancel,
            handleClickDelete,
            handleConfirmDelete,
            onEditClick,
            handleRescheduleClick,
          })
        }
      </div>,
    )}
  />;

PostList.propTypes = {
  posts: PropTypes.arrayOf(
    PropTypes.shape({
      text: PropTypes.string,
    }),
  ),
  handleClickApprove: PropTypes.func,
  handleDeleteCancel: PropTypes.func,
  handleClickDelete: PropTypes.func,
  handleConfirmDelete: PropTypes.func,
  onEditClick: PropTypes.func,
  handleRescheduleClick: PropTypes.func,
};

PostList.defaultProps = {
  posts: [],
};

export default PostList;
