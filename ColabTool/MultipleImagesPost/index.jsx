import React, { PropTypes } from 'react';
import {
  Image,
  LinkifiedText,
} from '@bufferapp/components';
import style from './style.css';
import Post from '../Shared/Post';

const MultipleImagesPost = ({
  draftDetails,
  imageSrc,
  isConfirmingDelete,
  isDeleting,
  isWorking,
  links,
  manager,
  onApproveClick,
  onCancelConfirmClick,
  onDeleteClick,
  onDeleteConfirmClick,
  onEditClick,
  retweetProfile,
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
          border={'rounded'}
          maxHeight={'20rem'}
          minHeight={'10rem'}
          objectFit={'cover'}
          src={imageSrc}
          width={'15rem'}
        />
      </div>
    </div>
  );

  return (
    <Post
      draftDetails={draftDetails}
      imageSrc={imageSrc}
      isConfirmingDelete={isConfirmingDelete}
      isDeleting={isDeleting}
      isWorking={isWorking}
      links={links}
      manager={manager}
      onApproveClick={onApproveClick}
      onCancelConfirmClick={onCancelConfirmClick}
      onDeleteClick={onDeleteClick}
      onDeleteConfirmClick={onDeleteConfirmClick}
      onEditClick={onEditClick}
      retweetProfile={retweetProfile}
      text={text}
    >
      {children}
    </Post>
  );
};

MultipleImagesPost.propTypes = {
  ...Post.commonPropTypes,
  imageSrc: PropTypes.string.isRequired,
  links: PropTypes.arrayOf(
    PropTypes.shape({
      displayString: PropTypes.string,
      expandedUrl: PropTypes.string,
      indices: PropTypes.arrayOf(React.PropTypes.number),
      rawString: PropTypes.string,
    }),
  ).isRequired,
  text: PropTypes.string.isRequired,
};

MultipleImagesPost.defaultProps = Post.defaultProps;

export default MultipleImagesPost;
