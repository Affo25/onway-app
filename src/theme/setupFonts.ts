import { Text, TextInput } from 'react-native';
import { fonts } from './fonts';

const defaultFontStyle = { fontFamily: fonts.regular };

if (Text.defaultProps == null) {
  Text.defaultProps = {};
}
Text.defaultProps.style = defaultFontStyle;

if (TextInput.defaultProps == null) {
  TextInput.defaultProps = {};
}
TextInput.defaultProps.style = defaultFontStyle;
