import { ActivityIndicator } from 'react-native';

type LoadingProps = {
  size?: 'small' | 'large';
};

export function Loading({ size = 'small' }: LoadingProps) {
  return (
    <ActivityIndicator
      size={size}
      className="items-center justify-center flex-1"
    />
  );
}
