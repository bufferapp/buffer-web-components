import React, { PropTypes } from 'react';
import {
  List,
} from '@bufferapp/components';
import TextPost from '../TextPost';

const parseTwitterLinks = () => undefined;

export const getOrdinalSuffix = (dayNumber) => {
  const possibleSuffix = [0, 'st', 'nd', 'rd'];

  return `${possibleSuffix[((dayNumber = Math.abs(dayNumber % 100)) - 20) % 10] || possibleSuffix[dayNumber] || 'th'}`;
};

export const isToday = (inputDate) => {
  const today = new Date();
  return today.toDateString() === inputDate.toDateString();
};

export const daysSinceDate = (inputDate) => {
  const today = new Date();
  const elapsedTimeInMs = today - inputDate;
  const days = (elapsedTimeInMs / (1000 * 60 * 60 * 24));

  return days;
};

const getDateString = (unconvertedDate, profileTimezone, options) => {
  options = options || {};
  const date = new Date(unconvertedDate * 1000);
  const time = date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
  const day = date.toLocaleDateString('en-US', { month: 'long', day: 'numeric' });
  const ordinalSuffix = getOrdinalSuffix(date.getDate());
  const zone = date.toLocaleTimeString('en-us', { timeZoneName: 'short' }).split(' ')[2];
  const timeString = ` at ${time} (${zone})`;

  if (isToday(date)) {
    return `${options.createdAt ? 'at' : ''} ${time} (${zone})`;
  } else if (options.createdAt && daysSinceDate(date) >= 3) {
    return `on ${day}${ordinalSuffix}`;
  }
  return `${day}${ordinalSuffix} ${options.isPastDue ? '' : timeString}`;
};

const isInThePast = (unconvertedDate) => {
  if (!unconvertedDate) return false;
  const date = new Date(unconvertedDate * 1000);
  const now = new Date();
  return date < now;
};

const getImageUrls = ({ draft }) => {
  if (!(draft.media && draft.media.picture && draft.extra_media)) return [];
  const imageUrls = draft.extra_media.map(media =>
    media.photo,
  );

  imageUrls.unshift(draft.media.picture);
  return imageUrls;
};

const getRetweetProfileInfo = ({ draft }) => {
  const retweet = draft.retweet;
  if (!retweet) {
    return undefined;
  }

  return {
    name: retweet.profile_name,
    handle: `@${retweet.username}`,
    avatarUrl: retweet.avatars.https,
  };
};

const getPostActionString = ({ draft, profileTimezone, isPastDue }) => {
  if (draft.scheduled_at) {
    const dateString = getDateString(draft.scheduled_at, profileTimezone, { isPastDue });
    return `This post ${isPastDue ? 'was' : 'is'} scheduled for ${dateString}`;
  } else if (draft.shared_now) {
    return 'This post will be shared on approval.';
  }

  return 'This post will be added to the queue.';
};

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
