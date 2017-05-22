import React, { PropTypes } from 'react';
import {
  Text,
} from '@bufferapp/components';
import style from './style.css';
import ScheduleTableHeader from './ScheduleTableHeader';

const ScheduleTable = ({
  day,
}) => (
  <div className={style.table}>
    {
      day.map(({
          dayName,
          postingTimesTotal,
        }) =>
          <div className={style.tableColumn}>
            <ScheduleTableHeader
              dayName={dayName}
              postingTimesTotal={postingTimesTotal}
            />
            <div className={style.tableCell}>
              <Text size={'small'}>09:21</Text>
            </div>
            <div className={style.tableCell}>
              <Text size={'small'}>11:55</Text>
            </div>
            <div className={style.tableCell}>
              <Text size={'small'}>14:12</Text>
            </div>
            <div className={style.tableCell}>
              <Text size={'small'}>16:25</Text>
            </div>
            <div className={style.tableCell}>
              <Text size={'small'}>20:10</Text>
            </div>
          </div>,
      )
    }
  </div>
);

ScheduleTable.propTypes = {
  day: PropTypes.shape({
    dayName: PropTypes.string,
    postingTimesTotal: PropTypes.number,
  }).isRequired,
};

export default ScheduleTable;
