import { useWindowDimensions } from 'react-native';

const BASE_WIDTH = 390;  // iPhone 14 logical width
const BASE_HEIGHT = 844; // iPhone 14 logical height

export function useScale(): number {
  const { width, height } = useWindowDimensions();
  const widthScale = Math.min(width, height) / BASE_WIDTH;
  const heightScale = Math.max(width, height) / BASE_HEIGHT;
  const raw = Math.min(widthScale, heightScale);
  return Math.min(Math.max(raw, 1.0), 1.8);
}
