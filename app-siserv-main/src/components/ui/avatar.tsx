import { Text, View } from 'react-native';

type Props = {
  label: string;
};

export function Avatar({ label, ...rest }: Props) {
  return (
    <View className="items-center justify-center rounded-full h-14 w-14 bg-zinc-800">
      <Text className="text-base text-white font-subtitle">{label}</Text>
    </View>
  );
}
