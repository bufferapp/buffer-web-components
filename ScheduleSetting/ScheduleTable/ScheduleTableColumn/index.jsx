import React from 'react';
import PropTypes from 'prop-types';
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
  times,
}) => (
  <div style={columnStyle}>
    <ScheduleTableHeader
      dayName={dayName}
      postingTimesTotal={times.length}
    />
    {
      times.map(time =>
        <div key={time}>
          <ScheduleTableCell>
            {time}
          </ScheduleTableCell>
        </div>)
    }
  </div>
);

ScheduleTableColumn.propTypes = {
  dayName: PropTypes.string.isRequired,
  times: PropTypes.arrayOf(PropTypes.string).isRequired,
};

export default ScheduleTableColumn;
