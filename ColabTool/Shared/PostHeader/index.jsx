import React, { PropTypes } from 'react';
import {
  Image,
  Text,
} from '@bufferapp/components';
import style from './style.css';

const getPostDetailString = (draftDetails) => {
  const hasIdInfo = draftDetails.userName || draftDetails.email;

  if (hasIdInfo) {
    if (draftDetails.isRetweet) {
      return `${hasIdInfo} created this retweet ${draftDetails.createdAt}`;
    } else if (draftDetails.via === 'api' || draftDetails.via === 'web') {
      return `${hasIdInfo} created this ${draftDetails.createdAt}`;
    }

    return `${hasIdInfo} created this via ${draftDetails.via} ${draftDetails.createdAt}`;
  } else if (draftDetails.isRetweet) {
    return `Created this retweet ${draftDetails.createdAt}`;
  } else if (draftDetails.via === 'api' || draftDetails.via === 'web') {
    return `Created this ${draftDetails.createdAt}`;
  }

  return `Created via ${draftDetails.via} ${draftDetails.createdAt}`;
};

const PostHeader = ({
  draftDetails,
}) =>
  <div className={style['post-details']}>
    <div className={style['post-author']}>
      <Image
        alt={draftDetails.userName}
        src={draftDetails.avatarUrl}
        width={'1.25rem'}
        border={'circle'}
      />
      <span className={style['post-info']}>
        <Text size={'small'}>{getPostDetailString(draftDetails)}</Text>
      </span>
    </div>
  </div>;

PostHeader.propTypes = {
  draftDetails: PropTypes.shape({
    avatarUrl: PropTypes.string,
    createdAt: PropTypes.string,
    email: PropTypes.string,
    isRetweet: PropTypes.bool,
    postAction: PropTypes.string,
    userName: PropTypes.string,
    via: PropTypes.string,
  }).isRequired,
};

export default PostHeader;
