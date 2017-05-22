import React, { PropTypes } from 'react';
import style from './style.css';
import ScheduleTableColumn from './ScheduleTableColumn';

const ScheduleTable = ({
  day,
}) => (
  <div className={style.table}>
    {
      day.map(({
        dayName,
        postingTimesTotal,
        times,
      }) =>
        <ScheduleTableColumn
          dayName={dayName}
          postingTimesTotal={postingTimesTotal}
          times={times}
        />,
      )
    }
  </div>
);

ScheduleTable.propTypes = {
  day: PropTypes.shape({
    dayName: PropTypes.string,
    postingTimesTotal: PropTypes.number,
    times: PropTypes.arrayOf(PropTypes.string),
  }).isRequired,
};

export default ScheduleTable;
