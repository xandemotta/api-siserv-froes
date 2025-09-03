import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Text, TouchableOpacity, TouchableOpacityProps } from 'react-native';

import { colors } from '@/styles/colors';

type FloatButtonProps = TouchableOpacityProps & {
  icon?: keyof typeof MaterialCommunityIcons.glyphMap | boolean;
  title: string;
};

export function FloatButton({
  icon = false,
  title,
  ...rest
}: FloatButtonProps) {
  return (
    <TouchableOpacity
      className="absolute flex-row items-center gap-1 px-5 py-3 rounded-full bg-zinc-800 bottom-4 right-5"
      activeOpacity={0.7}
      {...rest}
    >
      {icon ? (
        <MaterialCommunityIcons
          name={icon}
          size={22}
          color={colors.primary[600]}
        />
      ) : null}

      <Text className="font-subtitle text-primary-600">{title}</Text>
    </TouchableOpacity>
  );
}
