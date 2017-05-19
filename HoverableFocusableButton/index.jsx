import React, { Component } from 'react';
import {
  Button,
} from '@bufferapp/components';

export default class HoverableFocusableButton extends Component {
  static propTypes = {
    ...Button.propTypes,
  }
  constructor() {
    super();
    this.state = {
      hovered: false,
      focused: false,
    };
  }

  handleMouseEnter() {
    this.setState({
      hovered: true,
    });
  }

  handleMouseLeave() {
    this.setState({
      hovered: false,
    });
  }

  handleFocus() {
    this.setState({
      focused: true,
    });
  }

  handleBlur() {
    this.setState({
      focused: false,
    });
  }

  render() {
    return (
      <Button
        hovered={this.state.hovered}
        focused={this.state.focused}
        onMouseEnter={() => this.handleMouseEnter()}
        onMouseLeave={() => this.handleMouseLeave()}
        onFocus={() => this.handleFocus()}
        onBlur={() => this.handleBlur()}
        {...this.props}
      >
        {this.props.children}
      </Button>
    );
  }
}
