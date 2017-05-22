import React, { PropTypes } from 'react';
import {
  Text,
} from '@bufferapp/components';
import style from './style.css';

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
            <div className={style.tableHeader}>
              <Text color={'outerSpace'} size={'small'} weight={'bold'}>{dayName}</Text><br />
              <Text size={'small'}>{postingTimesTotal} Posting Times</Text>
            </div>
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
