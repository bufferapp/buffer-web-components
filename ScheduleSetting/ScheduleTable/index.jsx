import React, { PropTypes } from 'react';
import {
  borderWidth,
  borderRadius,
} from '@bufferapp/components/style/border';
import { mystic } from '@bufferapp/components/style/color';
import ScheduleTableColumn from './ScheduleTableColumn';

const tableStyle = {
  border: `${borderWidth} solid ${mystic}`,
  borderRadius,
  display: 'flex',
  overflow: 'hidden',
};

const ScheduleTable = ({
  day,
}) => (
  <div style={tableStyle}>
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
