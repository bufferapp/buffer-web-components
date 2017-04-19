import React, { PropTypes } from 'react';
import {
  Card,
  LinkifiedText,
} from '@bufferapp/components';
import style from './style.css';
import PostFooter from '../PostFooter';
import PostHeader from '../PostHeader';
import RetweetPanel from '../RetweetPanel';

const renderRetweetComment = (comment, links) => (
  <LinkifiedText
    links={links}
    newTab
    size={'mini'}
    unstyled
  >
    { comment }
  </LinkifiedText>
);

const renderRetweet = (children, retweetComment, retweetProfile) => {
  if (retweetProfile) {
    if (retweetComment) {
      return (
        <div className={style['post-content']}>
          { retweetComment ? renderRetweetComment(retweetComment) : '' }
          <Card>
            <div className={style['retweet-profile-wrapper']}>
              <RetweetPanel {...retweetProfile} />
            </div>
            { children }
          </Card>
        </div>
      );
    }
  }

  return (
    <div className={style['post-content']}>
      { children }
    </div>
  );
};

const Post = ({
  children,
  isConfirmingDelete,
  isDeleting,
  isPastDue,
  isWorking,
  manager,
  onApproveClick,
  onCancelConfirmClick,
  onDeleteClick,
  onDeleteConfirmClick,
  onEditClick,
  onRescheduleClick,
  draftDetails,
  retweetProfile,
}) =>
  <div className={style['post-container']}>
    <div className={style.post}>
      <Card
        faded={isDeleting}
        noPadding
      >
        <PostHeader
          draftDetails={draftDetails}
        />
        {renderRetweet(children, retweetProfile)}
        <PostFooter
          isDeleting={isDeleting}
          isConfirmingDelete={isConfirmingDelete}
          isPastDue={isPastDue}
          isWorking={isWorking}
          manager={manager}
          onApproveClick={onApproveClick}
          onCancelConfirmClick={onCancelConfirmClick}
          onDeleteClick={onDeleteClick}
          onDeleteConfirmClick={onDeleteConfirmClick}
          onEditClick={onEditClick}
          onRescheduleClick={onRescheduleClick}
          draftDetails={draftDetails}
        />
      </Card>
    </div>
  </div>;

Post.commonPropTypes = {
  isConfirmingDelete: PropTypes.bool,
  isDeleting: PropTypes.bool,
  isPastDue: PropTypes.bool,
  isWorking: PropTypes.bool,
  manager: PropTypes.bool,
  onApproveClick: PropTypes.func,
  onCancelConfirmClick: PropTypes.func.isRequired,
  onDeleteClick: PropTypes.func.isRequired,
  onDeleteConfirmClick: PropTypes.func.isRequired,
  onEditClick: PropTypes.func.isRequired,
  onRescheduleClick: PropTypes.func,
  draftDetails: PropTypes.shape({
    avatarUrl: PropTypes.string,
    createdAt: PropTypes.string,
    email: PropTypes.string,
    isRetweet: PropTypes.bool,
    postAction: PropTypes.string,
    userName: PropTypes.string,
    via: PropTypes.string,
  }).isRequired,
  retweetProfile: PropTypes.shape({
    avatarUrl: PropTypes.string,
    handle: PropTypes.string,
    name: PropTypes.string,
  }),
};

Post.propTypes = {
  ...Post.commonPropTypes,
  children: PropTypes.node.isRequired,
};

Post.defaultProps = {
  isConfirmingDelete: false,
  isDeleting: false,
  isPastDue: false,
  isWorking: false,
  manager: false,
};

export default Post;
