import React, { PropTypes } from 'react';
import {
  Image,
  Text,
} from '@bufferapp/components';
import style from './style.css';

const PostTopDetails = ({
  draftDetails,
}) =>
  <div className={style['post-details']}>
    <div className={style['post-author']}>
      <span className={style['post-details-author-image']}>
        <Image
          alt={draftDetails.userName}
          src={draftDetails.avatarUrl}
          width={'1.25rem'}
          border={'circle'}
        />
      </span>
      <span className={style['post-details-author-name']}>
        <Text size={'small'} weight={'thin'}>{draftDetails.userName}</Text>
      </span>
      <span className={style['post-info']}>
        <Text size={'small'} weight={'thin'}>via {draftDetails.via},</Text>
      </span>
      <span className={style['post-info']}>
        <Text size={'small'} weight={'thin'}>{draftDetails.createdAt}</Text>
      </span>
    </div>
  </div>;

PostTopDetails.propTypes = {
  draftDetails: PropTypes.shape({
    userName: PropTypes.string,
    avatarUrl: PropTypes.string,
    email: PropTypes.string,
    createdAt: PropTypes.string,
    via: PropTypes.string,
    postAction: PropTypes.string,
  }).isRequired,
};

export default PostTopDetails;
