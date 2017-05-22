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
  hovered: PropTypes.bool.isRequired,
  hoverColor: Text.propTypes.color,
  onMouseEnter: PropTypes.func.isRequired,
  onMouseLeave: PropTypes.func.isRequired,
};

HoverableText.defaultProps = {
  hoverColor: 'black',
};

export default HoverableText;
