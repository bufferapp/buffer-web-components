import React from 'react';
import {
  action,
  storiesOf,
} from '@kadira/storybook';
import { checkA11y } from 'storybook-addon-a11y';
import {
  Text,
} from '@bufferapp/components';
import HoverableFocusableButton from './index';

storiesOf('HoverableFocusableButton')
  .addDecorator(checkA11y)
  .add('default', () => (
    <HoverableFocusableButton onClick={action('on-click')}>
      Hoverable + Focusable
    </HoverableFocusableButton>
  ))
  .add('borderless', () => (
    <HoverableFocusableButton borderless>Button text</HoverableFocusableButton>
  ))
  .add('disabled', () => (
    <div>
      <p>Default</p>
      <HoverableFocusableButton disabled>Button text</HoverableFocusableButton><br /><br />
      <p>Borderless</p>
      <HoverableFocusableButton disabled borderless>
        Button text
      </HoverableFocusableButton><br /><br />
      <p>Large</p>
      <HoverableFocusableButton disabled large>Button text</HoverableFocusableButton><br /><br />
      <p>Secondary</p>
      <HoverableFocusableButton disabled secondary>
        Button text
      </HoverableFocusableButton><br /><br />
      <p>Small</p>
      <HoverableFocusableButton disabled small>Button text</HoverableFocusableButton><br /><br />
      <p>Tertiary</p>
      <HoverableFocusableButton disabled tertiary>Button text</HoverableFocusableButton><br /><br />
      <p>Warning</p>
      <HoverableFocusableButton disabled warning>Button text</HoverableFocusableButton>
      <p>Click Events Should Not Fire</p>
      <HoverableFocusableButton
        disabled
        onClick={action('button-click--should-not-happen')}
      >
        No Events :(
      </HoverableFocusableButton>
    </div>
  ))
  .add('large', () => (
    <HoverableFocusableButton large>Button text</HoverableFocusableButton>
  ))
  .add('secondary', () => (
    <HoverableFocusableButton secondary>Button text</HoverableFocusableButton>
  ))
  .add('small', () => (
    <HoverableFocusableButton small>Button text</HoverableFocusableButton>
  ))
  .add('tertiary', () => (
    <HoverableFocusableButton tertiary>Button text</HoverableFocusableButton>
  ))
  .add('warning', () => (
    <HoverableFocusableButton warning>Button text</HoverableFocusableButton>
  ))
  .add('fillContainer', () => (
    <div style={{ boxSizing: 'border-box' }}>
      <HoverableFocusableButton fillContainer>Max WIDTH</HoverableFocusableButton>
    </div>
  ))
  .add('onClick event', () => (
    <HoverableFocusableButton
      onClick={action('button-click')}
    >
      Click Me
    </HoverableFocusableButton>
  ))
  .add('noStyle', () => (
    <HoverableFocusableButton
      onClick={action('button-click')}
      noStyle
    >
      <Text size={'small'}>Use this as an a11y friendly click target</Text>
    </HoverableFocusableButton>
  ));
