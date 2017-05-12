import React, { PropTypes } from 'react';
import {
  Button,
  Text,
  ClockIcon,
  WarningIcon,
} from '@bufferapp/components';
import style from './style.css';

/* eslint-disable react/prop-types */

const renderConfirmDelete = ({
  onCancelConfirmClick,
}) =>
  <span className={style['post-cancel-delete']}>
    <Button onClick={onCancelConfirmClick} noStyle>
      <Text size={'small'}>Cancel</Text>
    </Button>
  </span>;


const renderDeleteButton = ({
  isConfirmingDelete,
  onDeleteConfirmClick,
  onDeleteClick,
}) =>
  <span className={style['post-button']}>
    <Button onClick={isConfirmingDelete ? onDeleteConfirmClick : onDeleteClick} noStyle>
      <Text size={'small'} color={isConfirmingDelete ? 'red' : undefined}>
        {isConfirmingDelete ? 'Confirm' : 'Delete'}
      </Text>
    </Button>
  </span>;

const renderDelete = ({
  hasPermission,
  isConfirmingDelete,
  onCancelConfirmClick,
  onDeleteConfirmClick,
  onDeleteClick,
}) => {
  if (!hasPermission) return;

  return (
    <span>
      {isConfirmingDelete ?
        renderConfirmDelete({ onCancelConfirmClick }) :
        undefined
      }
      {renderDeleteButton({
        isConfirmingDelete,
        onDeleteConfirmClick,
        onDeleteClick,
      })}
    </span>
  );
};

const renderEdit = ({
  hasPermission,
  manager,
  onEditClick,
  view,
}) => {
  if (!hasPermission) return;
  if (!manager && view === 'approval') return;

  return (
    <span className={style['post-button-last']}>
      <Button onClick={onEditClick} noStyle>
        <Text size={'small'}>Edit</Text>
      </Button>
    </span>
  );
};

const renderApproval = ({
  hasPermission,
  isPastDue,
  onApproveClick,
  onRequestApprovalClick,
  onRescheduleClick,
  manager,
  view,
}) => {
  const managerCopy = view === 'drafts' ? 'Add to Queue' : 'Approve';
  const contributorCopy = view === 'drafts' ? 'Request Approval' : '';

  if (isPastDue && hasPermission) {
    return (<span className={style['post-button-last']}>
      <span className={style['vertical-line']} />
      <Button onClick={onRescheduleClick} noStyle>
        <Text size={'small'} color={'blue'}>Reschedule</Text>
      </Button>
    </span>);
  }

  if (!isPastDue && manager) {
    return (<span className={style['post-button-last']}>
      <span className={style['vertical-line']} />
      <Button onClick={onApproveClick} noStyle>
        <Text size={'small'} color={'blue'}>{managerCopy}</Text>
      </Button>
    </span>);
  }

  if (!isPastDue && !manager) {
    return (<span className={style['post-button-last']}>
      <span className={style['vertical-line']} />
      <Button onClick={onRequestApprovalClick} noStyle>
        <Text size={'small'} color={'blue'}>{contributorCopy}</Text>
      </Button>
    </span>);
  }
  return null;
};

const renderIcon = isPastDue => (isPastDue ? <WarningIcon color={'torchRed'} /> : <ClockIcon />);

const renderMoveToDrafts = ({
  manager,
  onMoveToDraftsClick,
  view,
}) => {
  if (view !== 'approval') return;

  return (<span className={style[`post-button${ !manager ? '-last' : '' }`]}>
    <span className={style['vertical-line']} />
    <Button onClick={onMoveToDraftsClick} noStyle>
      <Text size={'small'} color={'blue'}> Move to Drafts </Text>
    </Button>
  </span>);
};

const renderText = ({
  draftDetails,
  isPastDue,
}) =>
  <span className={style['post-action']}>
    <Text size={'small'} color={isPastDue ? 'red' : undefined}>{draftDetails.postAction}</Text>
    {isPastDue ? <Text size={'small'}> - Please reschedule or delete.</Text> : null}
  </span>;

const renderControls = ({
  hasPermission,
  isDeleting,
  isConfirmingDelete,
  isPastDue,
  isWorking,
  manager,
  onApproveClick,
  onCancelConfirmClick,
  onDeleteClick,
  onEditClick,
  onDeleteConfirmClick,
  onMoveToDraftsClick,
  onRescheduleClick,
  onRequestApprovalClick,
  view,
}) => {
  const workingCopy = view === 'drafts' ? 'Adding...' : 'Approving...';

  if (isDeleting) {
    return (
      <Text size={'small'}> Deleting... </Text>
    );
  } else if (manager && isWorking) {
    return (
      <Text size={'small'}>{workingCopy}</Text>
    );
  } else if (isWorking) {
    return (
      <Text size={'small'}> Requesting... </Text>
    );
  }

  return (
    <div>
      {renderDelete({
        hasPermission,
        isConfirmingDelete,
        onCancelConfirmClick,
        onDeleteConfirmClick,
        onDeleteClick,
      })}
      {renderEdit({
        hasPermission,
        manager,
        onEditClick,
        view,
      })}
      {renderMoveToDrafts({
        manager,
        onMoveToDraftsClick,
        view,
      })}
      {renderApproval({
        hasPermission,
        isPastDue,
        onApproveClick,
        onRequestApprovalClick,
        onRescheduleClick,
        manager,
        view,
      })}
    </div>
  );
};

/* eslint-enable react/prop-types */

const PostFooter = ({
  hasPermission,
  isDeleting,
  isConfirmingDelete,
  isPastDue,
  isWorking,
  manager,
  onApproveClick,
  onCancelConfirmClick,
  onDeleteClick,
  onDeleteConfirmClick,
  onEditClick,
  onMoveToDraftsClick,
  onRequestApprovalClick,
  onRescheduleClick,
  draftDetails,
  view,
}) =>
  <div className={style['post-details']}>
    <div className={style['post-action-details']}>
      {renderIcon(isPastDue)}
      {renderText({ draftDetails, isPastDue })}
    </div>
    <div className={style['post-controls']}>
      {renderControls({
        hasPermission,
        isDeleting,
        isConfirmingDelete,
        isPastDue,
        isWorking,
        manager,
        onApproveClick,
        onCancelConfirmClick,
        onDeleteClick,
        onEditClick,
        onMoveToDraftsClick,
        onRequestApprovalClick,
        onRescheduleClick,
        onDeleteConfirmClick,
        view,
      })}
    </div>
  </div>;

PostFooter.propTypes = {
  hasPermission: PropTypes.bool.isRequired,
  isDeleting: PropTypes.bool,
  isConfirmingDelete: PropTypes.bool,
  isPastDue: PropTypes.bool,
  isWorking: PropTypes.bool,
  manager: PropTypes.bool,
  onApproveClick: PropTypes.func,
  onCancelConfirmClick: PropTypes.func.isRequired,
  onDeleteClick: PropTypes.func.isRequired,
  onDeleteConfirmClick: PropTypes.func.isRequired,
  onEditClick: PropTypes.func.isRequired,
  onMoveToDraftsClick: PropTypes.func.isRequired,
  onRequestApprovalClick: PropTypes.func.isRequired,
  onRescheduleClick: PropTypes.func,
  draftDetails: PropTypes.shape({
    userName: PropTypes.string,
    avatarUrl: PropTypes.string,
    email: PropTypes.string,
    createdAt: PropTypes.string,
    via: PropTypes.string,
    postAction: PropTypes.string,
  }).isRequired,
  view: PropTypes.string.isRequired,
};

PostFooter.defaultProps = {
  isDeleting: false,
  isConfirmingDelete: false,
  isPastDue: false,
  isWorking: false,
};

export default PostFooter;
