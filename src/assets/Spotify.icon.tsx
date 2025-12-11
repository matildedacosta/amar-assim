import { useBreakpointValue } from '@chakra-ui/react';
import { FaSpotify } from 'react-icons/fa';

interface SpotifyIconProps {
  size?: string | Record<string, string>;
  color?: string;
}

const SpotifyIcon = ({ size = '22px', color = 'currentColor' }: SpotifyIconProps) => {
  const iconSize = useBreakpointValue(
    typeof size === 'string' ? { base: size } : size
  ) || '22px';

  return <FaSpotify size={iconSize} color={color} />;
};

export default SpotifyIcon;
