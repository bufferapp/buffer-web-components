import React from 'react';
import PropTypes from 'prop-types';
import { boxShadowLevelOne } from '@bufferapp/components/style/dropShadow';
import {
  Button,
  CloseIcon,
  InputTime,
} from '@bufferapp/components';
import { calculateStyles } from '@bufferapp/components/lib/utils';
import PseudoClassComponent from '@bufferapp/components/PseudoClassComponent';

const ScheduleTableCellStateless = ({
  hovered,
  input,
  onMouseEnter,
  onMouseLeave,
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

  if (hovered) {
    return (
      <div
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        style={style}
      >
        <div style={buttonStyle}>
          <Button icon>
            <CloseIcon />
          </Button>
        </div>
        <InputTime input={input} />
      </div>
    );
  }

  return (
    <div
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      style={style}
    >
      <InputTime input={input} />
    </div>
  );
};

ScheduleTableCellStateless.defaultProps = {
  hovered: false,
  onMouseEnter: undefined,
  onMouseLeave: undefined,
};

ScheduleTableCellStateless.propTypes = {
  hovered: PropTypes.bool,
  input: PropTypes.shape({
    value: PropTypes.oneOfType([
      PropTypes.shape({
        hours: PropTypes.number.isRequired,
        minutes: PropTypes.number.isRequired,
      }),
      PropTypes.string,
    ]),
    onChange: PropTypes.func.isRequired,
  }).isRequired,
  onMouseEnter: PropTypes.func,
  onMouseLeave: PropTypes.func,
};

class ScheduleTableCell extends PseudoClassComponent {
  render() {
    const { children, ...rest } = this.props;
    let hoveredChildren = children;
    // string as children isn't clonable
    if (React.isValidElement(children)) {
      hoveredChildren = React.cloneElement(
        children,
        { hovered: this.state.hovered },
      );
    }
    return (
      <ScheduleTableCellStateless
        {...rest}
        hovered={this.state.hovered}
        focused={this.state.focused}
        onMouseEnter={() => this.handleMouseEnter()}
        onMouseLeave={() => this.handleMouseLeave()}
        onFocus={() => this.handleFocus()}
        onBlur={() => this.handleBlur()}
      >
        {hoveredChildren}
      </ScheduleTableCellStateless>
    );
  }
}

export default ScheduleTableCell;
