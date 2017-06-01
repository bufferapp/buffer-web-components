import React from 'react';
import PropTypes from 'prop-types';
import {
  Button,
  CloseIcon,
  InputTime,
} from '@bufferapp/components';
import { boxShadowLevelOne } from '@bufferapp/components/style/dropShadow';
import { calculateStyles } from '@bufferapp/components/lib/utils';
import TableCell from '../../../TableCell';

/* eslint-disable react/prop-types */
const TableCellContents = ({
  hovered,
  select24Hours,
  time,
}) => {
  const style = calculateStyles({
    default: {
      alignItems: 'center',
      display: 'flex',
      justifyContent: 'center',
      paddingBottom: '0.5rem',
      paddingTop: '0.5rem',
      position: 'relative',
    },
    hovered: {
      boxShadow: boxShadowLevelOne,
    },
  }, {
    hovered,
  });

  const buttonStyle = calculateStyles({
    default: {
      display: 'flex',
      left: '0.5rem',
      position: 'absolute',
    },
  });

  return (
    <div style={style}>
      { hovered ?
        <div style={buttonStyle}>
          <Button noStyle>
            <CloseIcon />
          </Button>
        </div>
        :
        null
      }
      { select24Hours ?
        <InputTime
          input={time}
          noStyle
          select24Hours
        />
        :
        <InputTime
          input={time}
          noStyle
        />
      }
    </div>
  );
};
/* eslint-enable react/prop-types */

const ScheduleTableCell = ({
  select24Hours,
  time,
}) => (
  <TableCell>
    <TableCellContents select24Hours={select24Hours} time={time} />
  </TableCell>
  );

ScheduleTableCell.propTypes = {
  select24Hours: PropTypes.bool.isRequired,
  time: PropTypes.shape({
    value: PropTypes.oneOfType([
      PropTypes.shape({
        hours: PropTypes.number.isRequired,
        minutes: PropTypes.number.isRequired,
      }),
      PropTypes.string,
    ]),
    onChange: PropTypes.func.isRequired,
  }).isRequired,
};

export default ScheduleTableCell;
