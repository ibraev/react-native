import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { Colors } from '../utils/colors';

const Button = ({
  name,
  type,
  onPress,
}: {
  name: string;
  type: 'top' | 'rigth' | 'number';
  onPress: () => void;
}) => {
  const isActive = {
    backgroundColor:
      type === 'top'
        ? Colors.btnDark
        : type === 'rigth'
        ? Colors.btnRight
        : Colors.btnLight,
  };
  return (
    <TouchableOpacity onPress={onPress} style={[style.button, isActive]}>
      <Text
        style={{
          fontSize: 34,
          color: type === 'number' ? Colors.black : Colors.white,
        }}
      >
        {name}
      </Text>
    </TouchableOpacity>
  );
};

export default Button;

const style = StyleSheet.create({
  button: {
    height: 70,
    width: 70,
    borderRadius: 10,
    padding: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.btnDark,
  },
});
