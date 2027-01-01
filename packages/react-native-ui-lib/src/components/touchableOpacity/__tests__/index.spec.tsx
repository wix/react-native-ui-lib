import React from 'react';
import {TouchableOpacity as RNTouchableOpacity} from 'react-native';
import {render, screen, userEvent} from '@testing-library/react-native';
import TouchableOpacity from '../index';

const TEST_ID = 'touchable_opacity_test_id';
const LONG_PRESS_DURATION = 600;

describe('TouchableOpacity', () => {
  beforeEach(() => {
    jest.useFakeTimers({legacyFakeTimers: false});
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  const setup = () => userEvent.setup({advanceTimers: jest.advanceTimersByTime});

  describe('without onLongPress', () => {
    it('should call onPress when pressed', async () => {
      const onPress = jest.fn();
      render(<TouchableOpacity testID={TEST_ID} onPress={onPress}/>);

      await setup().press(screen.getByTestId(TEST_ID));

      expect(onPress).toHaveBeenCalledTimes(1);
    });

    it('should call onPress when held for longer than the long press delay', async () => {
      const onPress = jest.fn();
      render(<TouchableOpacity testID={TEST_ID} onPress={onPress}/>);

      await setup().longPress(screen.getByTestId(TEST_ID), {duration: LONG_PRESS_DURATION});

      expect(onPress).toHaveBeenCalledTimes(1);
    });
  });

  describe('with onLongPress', () => {
    it('should call onLongPress and not onPress when held for longer than the long press delay', async () => {
      const onPress = jest.fn();
      const onLongPress = jest.fn();
      render(<TouchableOpacity testID={TEST_ID} onPress={onPress} onLongPress={onLongPress}/>);

      await setup().longPress(screen.getByTestId(TEST_ID), {duration: LONG_PRESS_DURATION});

      expect(onLongPress).toHaveBeenCalledTimes(1);
      expect(onPress).not.toHaveBeenCalled();
    });

    it('should call onPress and not onLongPress when pressed briefly', async () => {
      const onPress = jest.fn();
      const onLongPress = jest.fn();
      render(<TouchableOpacity testID={TEST_ID} onPress={onPress} onLongPress={onLongPress}/>);

      await setup().press(screen.getByTestId(TEST_ID));

      expect(onPress).toHaveBeenCalledTimes(1);
      expect(onLongPress).not.toHaveBeenCalled();
    });
  });

  describe('accessibility', () => {
    const getRNTouchableProps = () => screen.UNSAFE_getByType(RNTouchableOpacity).props;

    it('should pass a disabled accessibilityState, not the removed accessibilityStates prop', () => {
      render(<TouchableOpacity testID={TEST_ID} disabled/>);

      expect(getRNTouchableProps().accessibilityState).toEqual({disabled: true});
      expect(getRNTouchableProps().accessibilityStates).toBeUndefined();
      expect(screen.getByTestId(TEST_ID).props.accessibilityState).toEqual(expect.objectContaining({disabled: true}));
    });

    it('should add disabled to an accessibilityState passed by the caller', () => {
      render(<TouchableOpacity testID={TEST_ID} disabled accessibilityState={{selected: true}}/>);

      expect(getRNTouchableProps().accessibilityState).toEqual({selected: true, disabled: true});
    });

    it('should keep the caller accessibilityState as is when disabled is not passed', () => {
      const accessibilityState = {checked: true};
      render(<TouchableOpacity testID={TEST_ID} accessibilityState={accessibilityState}/>);

      expect(getRNTouchableProps().accessibilityState).toBe(accessibilityState);
    });

    it('should default the role to button and keep a role passed by the caller', () => {
      const {rerender} = render(<TouchableOpacity testID={TEST_ID}/>);
      expect(getRNTouchableProps().accessibilityRole).toBe('button');

      rerender(<TouchableOpacity testID={TEST_ID} accessibilityRole="link"/>);
      expect(getRNTouchableProps().accessibilityRole).toBe('link');
    });
  });
});
