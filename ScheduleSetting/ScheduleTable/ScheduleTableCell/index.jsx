import React, { PropTypes } from 'react';
import {
  Text,
} from '@bufferapp/components';
import style from './style.css';

const ScheduleTableCell = ({
  time,
}) => (
  <div className={style.cell}>
    <Text size={'small'}>{time}</Text>
  </div>
);

ScheduleTableCell.propTypes = {
  time: PropTypes.string.isRequired,
};

export default ScheduleTableCell;
