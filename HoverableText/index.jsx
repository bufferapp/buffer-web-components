import React from 'react';
import PropTypes from 'prop-types';
import {
  Text,
} from '@bufferapp/components';

const HoverableText = ({
  color,
  children,
  hovered,
  hoverColor,
  size,
  onMouseEnter,
  onMouseLeave,
}) =>
  <span
    onMouseEnter={onMouseEnter}
    onMouseLeave={onMouseLeave}
  >
    <Text
      color={hovered ? hoverColor : color}
      size={size}
    >
      {children}
    </Text>
  </span>;

HoverableText.propTypes = {
  ...Text.propTypes,
  hovered: PropTypes.bool,
  hoverColor: Text.propTypes.color,
  onMouseEnter: PropTypes.func,
  onMouseLeave: PropTypes.func,
};

HoverableText.defaultProps = {
  hoverColor: 'black',
  hovered: false,
  onMouseEnter: () => {},
  onMouseLeave: () => {},
};

export default HoverableText;
