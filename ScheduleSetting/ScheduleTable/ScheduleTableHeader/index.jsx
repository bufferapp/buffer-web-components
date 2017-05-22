import React, { PropTypes } from 'react';
import {
  Text,
} from '@bufferapp/components';
import style from './style.css';

const ScheduleTableHeader = ({
  dayName,
  postingTimesTotal,
}) => (
  <div className={style.header}>
    <Text color={'outerSpace'} size={'small'} weight={'bold'}>{dayName}</Text><br />
    <Text size={'small'}>{postingTimesTotal} Posting Times</Text>
  </div>
);

ScheduleTableHeader.propTypes = {
  dayName: PropTypes.string.isRequired,
  postingTimesTotal: PropTypes.number.isRequired,
};

export default ScheduleTableHeader;
