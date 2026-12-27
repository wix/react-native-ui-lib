import React from 'react';
import {render, screen} from '@testing-library/react-native';
import {RadioButtonDriver} from '../RadioButton.driver';
import {Assets, RadioButton, RadioButtonProps} from '../../../index';

const testID = 'checkbox';

const TestCase = (props: RadioButtonProps) => {
  return <RadioButton {...props} testID={testID}/>;
};
describe('RadioButton renderer test', () => {
  afterEach(() => RadioButtonDriver.clear());

  it('should render a RadioButton', async () => {
    const component = <TestCase/>;
    const driver = new RadioButtonDriver({component, testID});

    expect(await driver.exists()).toBeTruthy();
  });

  it('should render a RadioButton with label', async () => {
    const component = <TestCase label={'test'}/>;
    const driver = new RadioButtonDriver({component, testID});

    expect(await driver.hasLabel()).toBeTruthy();
  });

  it('should render a RadioButton with icon', async () => {
    const component = <TestCase iconSource={Assets.internal.icons.x}/>;
    const driver = new RadioButtonDriver({component, testID});

    expect(await driver.hasIcon()).toBeTruthy();
  });

  it('should render a RadioButton with label and icon', async () => {
    const component = <TestCase label={'test'} iconSource={Assets.internal.icons.x}/>;
    const driver = new RadioButtonDriver({component, testID});

    expect(await driver.hasLabel()).toBeTruthy();
    expect(await driver.hasIcon()).toBeTruthy();
  });

  describe('accessibility', () => {
    const getRadio = () => screen.getByTestId(testID);

    it('should be a radio that reports it is not checked', () => {
      render(<TestCase label="Default" onPress={jest.fn()}/>);

      expect(getRadio().props.accessibilityRole).toBe('radio');
      expect(getRadio().props.accessibilityState).toEqual(expect.objectContaining({checked: false, disabled: false}));
    });

    it('should report checked and disabled', () => {
      render(<TestCase label="Default" selected disabled onPress={jest.fn()}/>);

      expect(getRadio().props.accessibilityState).toEqual(expect.objectContaining({checked: true, disabled: true}));
    });

    it('should report its state when it is not pressable', () => {
      render(<TestCase label="Default" selected/>);

      expect(getRadio().props.accessibilityRole).toBe('radio');
      expect(getRadio().props.accessibilityState).toEqual(expect.objectContaining({checked: true}));
    });

    it('should keep other states passed by the caller', () => {
      render(<TestCase label="Default" accessibilityState={{busy: true}} onPress={jest.fn()}/>);

      expect(getRadio().props.accessibilityState).toEqual(expect.objectContaining({busy: true, checked: false}));
    });

    it('should keep the existing label, which e2e tests read', () => {
      const {rerender} = render(<TestCase label="Default" onPress={jest.fn()}/>);
      expect(getRadio().props.accessibilityLabel).toBe('unselected. Default');

      rerender(<TestCase label="Default" selected onPress={jest.fn()}/>);
      expect(getRadio().props.accessibilityLabel).toBe('selected. Default');
    });
  });
});
