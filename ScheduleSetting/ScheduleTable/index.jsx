import React, { PropTypes } from 'react';
import style from './style.css';
import ScheduleTableHeader from './ScheduleTableHeader';
import ScheduleTableCell from './ScheduleTableCell';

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
          <div className={style.tableColumn}>
            <ScheduleTableHeader
              dayName={dayName}
              postingTimesTotal={postingTimesTotal}
            />
            {
              times.map(individualTime => <ScheduleTableCell time={individualTime} />)
            }
          </div>,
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
