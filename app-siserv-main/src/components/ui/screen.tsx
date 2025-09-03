import clsx from 'clsx';
import { View } from 'react-native';

type Props = {
  children: React.ReactNode;
  className?: string;
};

export function Screen({ children, className }: Props) {
  return <View className={clsx('flex-1 p-4', className)}>{children}</View>;
}
