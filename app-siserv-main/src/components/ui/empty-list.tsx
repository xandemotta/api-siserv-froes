import { MaterialCommunityIcons } from '@expo/vector-icons';
import React from 'react';
import { Text, View } from 'react-native';

import { colors } from '@/styles/colors';
import { Loading } from './loading';

type Props = {
  isLoading?: boolean;
};

export const EmptyList = React.memo(({ isLoading }: Props) => {
  return (
    <View className="min-h-[400px] flex-1 items-center justify-center">
      {!isLoading ? (
        <View className="items-center">
          <MaterialCommunityIcons
            name="playlist-remove"
            size={42}
            color={colors.white}
          />

          <Text className="text-xl text-white font-title">
            Nenhum dado encontrado
          </Text>
        </View>
      ) : (
        <Loading size="large" />
      )}
    </View>
  );
});
