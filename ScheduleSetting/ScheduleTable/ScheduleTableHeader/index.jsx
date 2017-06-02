import React from 'react';
import PropTypes from 'prop-types';
import { borderWidth } from '@bufferapp/components/style/border';
import {
  mystic,
  outerSpace,
  shuttleGray,
} from '@bufferapp/components/style/color';
import {
  fontFamily,
  fontSizeSmall,
  fontWeightBold,
} from '@bufferapp/components/style/font';

const headerStyle = {
  borderBottom: `${borderWidth} solid ${mystic}`,
  color: shuttleGray,
  fontFamily,
  fontSize: fontSizeSmall,
  padding: '0.25rem',
};

const headerDayNameStyle = {
  color: outerSpace,
  fontFamily,
  fontSize: fontSizeSmall,
  fontWeight: fontWeightBold,
};

const ScheduleTableHeader = ({
  dayName,
  postingTimesTotal,
}) => (
  <div style={headerStyle}>
    <span style={headerDayNameStyle}>{dayName}</span><br />
    {postingTimesTotal} Posting Times
  </div>
);

ScheduleTableHeader.propTypes = {
  dayName: PropTypes.string.isRequired,
  postingTimesTotal: PropTypes.number.isRequired,
};

export default ScheduleTableHeader;
