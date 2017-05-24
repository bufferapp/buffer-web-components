import React from 'react';
import PropTypes from 'prop-types';
import { borderWidth } from '@bufferapp/components/style/border';
import { aquaHaze, geyser, mystic } from '@bufferapp/components/style/color';
import ScheduleTableHeader from '../ScheduleTableHeader';
import ScheduleTableCell from '../ScheduleTableCell';

const columnStyle = {
  borderRight: `${borderWidth} solid ${mystic}`,
  flexGrow: '1',
  textAlign: 'center',
};

const columnNoTimesStyle = {
  backgroundColor: aquaHaze,
  borderRight: `${borderWidth} solid ${mystic}`,
  color: geyser,
  flexGrow: '1',
  textAlign: 'center',
};

const ScheduleTableColumn = ({
  dayName,
  times,
}) => {
  if (times.length === 0) {
    return (
      <div style={columnNoTimesStyle}>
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
  }
  return (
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
};

ScheduleTableColumn.propTypes = {
  dayName: PropTypes.string.isRequired,
  times: PropTypes.arrayOf(PropTypes.string).isRequired,
};

export default ScheduleTableColumn;
