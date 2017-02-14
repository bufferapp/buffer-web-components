import React, { PropTypes } from 'react';
import {
  Card,
  Image,
  LinkifiedText,
  Text
} from '@bufferapp/components';
import style from './style.css';
import Post from '../Shared/Post';

// TODO: Add color={'gray'} to Text component in buffer-components then use in url below
// TODO: Padding between inner/outer card 0.5 for left, right, bottom?
const LinkPost = ({
  isConfirmingDelete,
  isDeleting,
  isWorking,
  hovered,
  imageSrc,
  links,
  linkAttachment,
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
      <div className={style['post-content-text']}>
        <LinkifiedText
          links={links}
        >
          {text}
        </LinkifiedText>
      </div>
      <div className={style['link-attachment-container']}>
        <Card
          hovered={hovered}
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
          noPadding
        >
          <div className={style['link-attachment-content']}>
            <div className={style['link-attachment-image']}>
              <Image
                src={imageSrc}
                width={'15em'}
                height={'100%'}
                maxWidth={'15em'}
                maxHeight={'15em'}
                border={'rounded'}
              />
            </div>
            <div className={style['link-attachment-text']}>
              <span className={style['link-title']}>
                <Text>
                  {linkAttachment.title}
                </Text>
              </span>
              <span className={style['link-url']}>
                <Text size={'small'}> 
                  {linkAttachment.url}
                </Text>
              </span>
              <span className={style['link-description']}>
                <Text size={'small'}>
                  {linkAttachment.description}
                </Text>
              </span>
            </div>
          </div>
        </Card> 
      </div> 
    </div>
  );

  return (
    <Post
      isConfirmingDelete={isConfirmingDelete}
      isDeleting={isDeleting}
      isWorking={isWorking}
      hovered={hovered}
      imageSrc={imageSrc}
      links={links}
      linkAttachment={linkAttachment}
      manager={manager}
      onApproveClick={onApproveClick}
      onCancelConfirmClick={onCancelConfirmClick}
      onDeleteClick={onDeleteClick}
      onDeleteConfirmClick={onDeleteConfirmClick}
      onEditClick={onEditClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      profile={profile}
      postType={'link'}
      text={text}
    >
      {children}
    </Post>
  );
};

LinkPost.propTypes = {
  ...Post.commonPropTypes,
  imageSrc: PropTypes.string.isRequired,
  links: PropTypes.arrayOf(
    PropTypes.shape({
      rawString: PropTypes.string,
      displayString: PropTypes.string,
      expandedUrl: PropTypes.string,
      indices: PropTypes.arrayOf(React.PropTypes.number),
    }),
  ).isRequired,
  linkAttachment: PropTypes.shape({
      title: PropTypes.string,
      description: PropTypes.string,
      url: PropTypes.string,
    }).isRequired,
  text: PropTypes.string.isRequired,
};

LinkPost.defaultProps = Post.defaultProps;

export default LinkPost;
