import React, { PropTypes } from 'react';
import {
  Button,
} from '@bufferapp/components';
import style from './style.css';

const calculateButtonText = ({ manager, working }) => {
  if (manager && !working) {
    return 'Approve';
  } else if (manager) {
    return 'Approving ...';
  } else if (!working) {
    return 'Request Approval';
  }
  return 'Requesting Approval ...';
};

const PostButtonPanel = ({ manager, working, disabled }) =>
  <div className={style['button-panel']}>
    <Button fillContainer disabled={working || disabled}>
      {calculateButtonText({ manager, working })}
    </Button>
  </div>;

PostButtonPanel.propTypes = {
  disabled: PropTypes.bool,
  manager: PropTypes.bool,
  working: PropTypes.bool,
};

PostButtonPanel.defaultProps = {
  disabled: false,
  manager: false,
  working: false,
};

export default PostButtonPanel;
