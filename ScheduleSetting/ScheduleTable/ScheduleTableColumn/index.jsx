import React, { PropTypes } from 'react';
import style from './style.css';
import ScheduleTableHeader from '../ScheduleTableHeader';
import ScheduleTableCell from '../ScheduleTableCell';

const ScheduleTableColumn = ({
  dayName,
  postingTimesTotal,
  times,
}) => (
  <div className={style.column}>
    <ScheduleTableHeader
      dayName={dayName}
      postingTimesTotal={postingTimesTotal}
    />
    {
      times.map(individualTime => <ScheduleTableCell time={individualTime} />)
    }
  </div>
);

ScheduleTableColumn.propTypes = {
  dayName: PropTypes.string.isRequired,
  postingTimesTotal: PropTypes.number.isRequired,
  times: PropTypes.arrayOf(PropTypes.string).isRequired,
};

export default ScheduleTableColumn;
