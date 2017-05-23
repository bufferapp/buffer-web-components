import React, { PropTypes } from 'react';
import {
  Text,
} from '@bufferapp/components';
import {
  mystic,
} from '@bufferapp/components/style/color';

const cellStyle = {
  paddingTop: '0.5rem',
  paddingBottom: '0.5rem',
};

const cellHoverStyle = {
  paddingTop: '0.5rem',
  paddingBottom: '0.5rem',
  backgroundColor: mystic,
};

const ScheduleTableCell = ({
  time,
  isHover,
}) => {
  if (isHover) {
    return (
      <div style={cellHoverStyle}>
        <Text size={'small'}>{time}</Text>
      </div>
    );
  }

  return (
    <div style={cellStyle}>
      <Text size={'small'}>{time}</Text>
    </div>
  );
};

ScheduleTableCell.defaultProps = {
  isHover: false,
};

ScheduleTableCell.propTypes = {
  time: PropTypes.string.isRequired,
  isHover: PropTypes.bool,
};

export default ScheduleTableCell;
