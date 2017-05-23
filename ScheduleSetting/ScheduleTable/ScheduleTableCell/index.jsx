import React, { PropTypes } from 'react';
import { mystic } from '@bufferapp/components/style/color';
import { Text } from '@bufferapp/components';

const cellStyle = {
  paddingBottom: '0.5rem',
  paddingTop: '0.5rem',
};

const cellHoverStyle = {
  backgroundColor: mystic,
  paddingBottom: '0.5rem',
  paddingTop: '0.5rem',
};

const ScheduleTableCell = ({
  isHover,
  time,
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
  isHover: PropTypes.bool,
  time: PropTypes.string.isRequired,
};

export default ScheduleTableCell;
