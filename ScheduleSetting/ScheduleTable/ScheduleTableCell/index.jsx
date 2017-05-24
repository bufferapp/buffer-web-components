import React from 'react';
import PropTypes from 'prop-types';
import { boxShadowLevelOne } from '@bufferapp/components/style/dropShadow';
import {
  Button,
  CloseIcon,
  Text,
} from '@bufferapp/components';
import { calculateStyles } from '@bufferapp/components/lib/utils';
import PseudoClassComponent from '@bufferapp/components/PseudoClassComponent';

const ScheduleTableCellStateless = ({
  children,
  hovered,
  onMouseEnter,
  onMouseLeave,
}) => {
  const style = calculateStyles({
    default: {
      display: 'flex',
      paddingTop: '0.5rem',
      paddingBottom: '0.5rem',
      alignItems: 'center',
      justifyContent: 'center',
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
      marginRight: '0.5rem',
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
        <Text size={'small'}>{children}</Text>
      </div>
    );
  }

  return (
    <div
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      style={style}
    >
      <Text size={'small'}>{children}</Text>
    </div>
  );
};

ScheduleTableCellStateless.defaultProps = {
  hovered: false,
  onMouseEnter: undefined,
  onMouseLeave: undefined,
};

ScheduleTableCellStateless.propTypes = {
  children: PropTypes.string.isRequired,
  hovered: PropTypes.bool,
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
