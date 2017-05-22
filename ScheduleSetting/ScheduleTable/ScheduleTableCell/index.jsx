import React, { PropTypes } from 'react';
import {
  Text,
} from '@bufferapp/components';
import style from './style.css';

const ScheduleTableCell = ({
  time,
  isHover,
}) => {
  if (isHover) {
    return (
      <div className={style.cellHover}>
        <Text size={'small'}>{time}</Text>
      </div>
    );
  }

  return (
    <div className={style.cell}>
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
