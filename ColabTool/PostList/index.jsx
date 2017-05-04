import React, { PropTypes } from 'react';
import {
  List,
} from '@bufferapp/components';
import TextPost from '../TextPost';


const isInThePast = () => false;

const parseTwitterLinks = () => undefined;

const getImageUrls = () => undefined;

const getRetweetProfileInfo = () => undefined;

const getDateString = () => undefined;

const getPostActionString = () => undefined;

const getDraftDetails = ({ draft, profileTimezone, isPastDue }) => {
  const createdAt = draft.created_at;
  const createdAtString = getDateString(createdAt, profileTimezone, { createdAt });
  const avatarUrl = draft.user.avatar || draft.user.gravatar;

  return {
    via: draft.via,
    userName: draft.user.name,
    email: draft.user.email,
    avatarUrl,
    createdAt: createdAtString,
    postAction: getPostActionString({ draft, profileTimezone, isPastDue }),
    isRetweet: draft.retweet !== undefined,
  };
};

const parseProps = ({ draft, user, profile }) => {
  const media = draft.media || {};
  const isVideo = media.video;
  const role = profile.organization_role;
  const profileTimezone = profile.timezone;
  // const isPastDue = isInThePast(draft.scheduled_at);
  const isPastDue = isInThePast(draft.scheduled_at);
  const hasPermission = user.id === draft.user_id || role === 1;
  let retweetComment;
  let text;

  if (draft.retweet) {
    text = draft.retweet.text;
    retweetComment = draft.retweet.comment;
  } else {
    text = draft.text;
  }

  return {
    key: draft.id,
    draft,
    hasPermission,
    isConfirmingDelete: draft.isDeleting && !draft.requestingDraftAction,
    isDeleting: draft.isDeleting && draft.requestingDraftAction,
    isPastDue,
    isWorking: !draft.isDeleting && draft.requestingDraftAction,
    imageSrc: isVideo ? media.thumbnail : media.picture,
    imageUrls: getImageUrls(draft),
    links: parseTwitterLinks(text),
    linkAttachment: {
      title: media.title,
      url: media.expanded_link,
      description: media.description,
      thumbnailUrl: media.preview,
    },
    manager: role === 1,
    // onApproveClick: () => this.props.handleClickApprove(draft, role === 1),
    // onCancelConfirmClick: () => this.props.handleDeleteCancel(draft.id),
    // onDeleteClick: () => this.props.handleClickDelete(draft),
    // onDeleteConfirmClick: () => this.props.handleConfirmDelete(draft),
    // onEditClick: () => this.props.onEditClick({
    //   draft,
    //   role,
    //   profileTimezone,
    // }),
    // onRescheduleClick: (e) => {
    //   this.props.handleRescheduleClick({ draftId: draft.id, target: e.target });
    // },
    draftDetails: getDraftDetails({ draft, profileTimezone, isPastDue }),
    retweetComment,
    retweetCommentLinks: parseTwitterLinks(retweetComment),
    retweetProfile: getRetweetProfileInfo(draft),
    text,
    type: isVideo ? 'VIDEO' : null,
  };
};

const PostList = ({ posts, user, profile }) =>
  <List
    items={posts.map(post => {
      return (
        <TextPost {...parseProps({ draft: post, user, profile })} />
      );
    })}
  />;

PostList.propTypes = {
  posts: PropTypes.arrayOf(
    PropTypes.shape({
      text: PropTypes.string,
    }),
  ),
};

PostList.defaultProps = {
  posts: [],
};

export default PostList;
