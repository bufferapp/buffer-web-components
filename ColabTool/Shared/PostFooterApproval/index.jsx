import React, { PropTypes } from 'react';
import {
  Button,
  Text,
} from '@bufferapp/components';
import {
  borderWidth,
} from '@bufferapp/components/style/border';
import {
  mystic,
} from '@bufferapp/components/style/color';

const verticalLineStyle = {
  marginRight: '0.7rem',
  marginLeft: '0.7rem',
  borderLeft: `${borderWidth} solid ${mystic}`,
};

const PostFooterApproval = ({
  hasPermission,
  isPastDue,
  onApproveClick,
  onRequestApprovalClick,
  onRescheduleClick,
  manager,
  view,
}) => {
  const isDraftsView = view === 'drafts';
  const managerCopy = isDraftsView ? 'Add to Queue' : 'Approve';

  if (isPastDue && hasPermission) {
    return (<span>
      <span style={verticalLineStyle} />
      <Button onClick={onRescheduleClick} noStyle>
        <Text size={'small'} color={'curiousBlue'}>Reschedule</Text>
      </Button>
    </span>);
  }

  if (manager) {
    return (<span>
      <span style={verticalLineStyle} />
      <Button onClick={onApproveClick} noStyle>
        <Text size={'small'} color={'curiousBlue'}>{managerCopy}</Text>
      </Button>
    </span>);
  }

  if (isDraftsView && hasPermission) {
    return (<span>
      <span style={verticalLineStyle} />
      <Button onClick={onRequestApprovalClick} noStyle>
        <Text size={'small'} color={'curiousBlue'}> Request Approval </Text>
      </Button>
    </span>);
  }
  return null;
};

PostFooterApproval.propTypes = {
  hasPermission: PropTypes.bool.isRequired,
  isPastDue: PropTypes.bool,
  onApproveClick: PropTypes.func,
  onRequestApprovalClick: PropTypes.func,
  onRescheduleClick: PropTypes.func,
  manager: PropTypes.bool,
  view: PropTypes.string.isRequired,
};

PostFooterApproval.defaultProps = {
  isPastDue: false,
};

export default PostFooterApproval;
