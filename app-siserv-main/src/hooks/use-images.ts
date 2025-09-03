import { useMMKVString } from 'react-native-mmkv';

import { storage } from '@/lib/mmkv/storage';
import { IMAGES } from '@/utils/constants/storage-keys';

export const useImages = () => {
  const [images, setImages] = useMMKVString(IMAGES, storage);

  if (images === undefined) {
    return ['[]', setImages] as const;
  }

  return [images, setImages] as const;
};
