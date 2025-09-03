import { Dimensions, Platform, StatusBar } from 'react-native';

export const IS_IOS = Platform.OS === 'ios';
export const IS_WEB = Platform.OS === 'web';
export const IS_ANDROID = Platform.OS === 'android';

const { width, height } = Dimensions.get('screen');
export const WIDTH = width;
export const HEIGHT = height;
export const STATUS_BAR_HEIGHT = IS_ANDROID ? StatusBar.currentHeight : 0;
