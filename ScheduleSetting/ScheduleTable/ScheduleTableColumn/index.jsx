import React, { PropTypes } from 'react';
import { borderWidth } from '@bufferapp/components/style/border';
import { mystic } from '@bufferapp/components/style/color';
import ScheduleTableHeader from '../ScheduleTableHeader';
import ScheduleTableCell from '../ScheduleTableCell';

const columnStyle = {
  borderRight: `${borderWidth} solid ${mystic}`,
  flexGrow: '1',
  marginRight: '-1px',
  textAlign: 'center',
};

const ScheduleTableColumn = ({
  dayName,
  postingTimesTotal,
  times,
}) => (
  <div style={columnStyle}>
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
