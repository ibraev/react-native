import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from 'react-native-paper';
import Button from '../components/Button';
import { OperatorType, numbers } from '../types/types';
import { Colors } from '../utils/colors';

function HomeScreen() {
  const [displayValue, setDisplayValue] = useState('0');
  const [firstValue, setFirstvalue] = useState('');
  const [operator, setOperator] = useState('');

  const onGetNumber = (number: numbers) => {
    if (displayValue === '0') {
      setDisplayValue(number);
    } else {
      setDisplayValue(displayValue + number);
    }
  };

  const clearDisplay = () => {
    setDisplayValue('0');
    setOperator('');
    setFirstvalue('');
  };

  const onDelete = () => {
    if (displayValue.length === 1) {
      setDisplayValue('0');
    } else {
      setDisplayValue(displayValue.slice(0, -1));
    }
  };

  const onOperator = (operator: OperatorType) => {
    setOperator(operator);
    setFirstvalue(displayValue);
    setDisplayValue('0');
  };

  const onCalculation = () => {
    const num_1 = parseFloat(firstValue);
    const num_2 = parseFloat(displayValue);

    if (operator === '+') {
      setDisplayValue((num_1 + num_2).toString());
    } else if (operator === '-') {
      setDisplayValue((num_1 - num_2).toString());
    } else if (operator === '*') {
      setDisplayValue((num_1 * num_2).toString());
    } else if (operator === '/') {
      setDisplayValue((num_1 / num_2).toString());
    } else if (operator === '%') {
      setDisplayValue((num_1 % num_2).toString());
    }
    setOperator('');
    setFirstvalue('');
  };
  return (
    <View style={style.container}>
      <View style={style.display}>
        <Text style={{ fontSize: 30, fontWeight: '300', color: 'black' }}>
          {firstValue + operator}
        </Text>
        <Text style={style.display_text}>{displayValue}</Text>
      </View>
      <View style={style.keyboard}>
        <Button name={'C'} type="top" onPress={() => clearDisplay()} />
        <Button name={'<'} type="top" onPress={onDelete} />
        <Button name={'%'} type="top" onPress={() => onOperator('%')} />
        <Button name={'/'} type="rigth" onPress={() => onOperator('/')} />
        <Button name={'7'} type="number" onPress={() => onGetNumber('7')} />
        <Button name={'8'} type="number" onPress={() => onGetNumber('9')} />
        <Button name={'9'} type="number" onPress={() => onGetNumber('9')} />
        <Button name={'*'} type="rigth" onPress={() => onOperator('*')} />
        <Button name={'6'} type="number" onPress={() => onGetNumber('6')} />
        <Button name={'5'} type="number" onPress={() => onGetNumber('5')} />
        <Button name={'4'} type="number" onPress={() => onGetNumber('4')} />
        <Button name={'-'} type="rigth" onPress={() => onOperator('-')} />
        <Button name={'1'} type="number" onPress={() => onGetNumber('1')} />
        <Button name={'2'} type="number" onPress={() => onGetNumber('2')} />
        <Button name={'3'} type="number" onPress={() => onGetNumber('3')} />
        <Button name={'+'} type="rigth" onPress={() => onOperator('+')} />
        <Button name={'0'} type="number" onPress={() => onGetNumber('0')} />
        <Button name={'00'} type="number" onPress={() => onGetNumber('00')} />
        <Button name={'.'} type="number" onPress={() => onOperator('.')} />
        <Button name={'='} type="rigth" onPress={() => onCalculation()} />
      </View>
    </View>
  );
}

const style = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboard: {
    flex: 2,
    backgroundColor: Colors.light,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 25,
    paddingVertical: 15,
  },

  display: {
    flex: 1,
    backgroundColor: Colors.gray,
    padding: 20,
    paddingHorizontal: 40,
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
  },
  display_text: {
    color: 'black',
    fontSize: 70,
    fontWeight: '300',
  },
});

export default HomeScreen;
