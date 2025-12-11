import { useBreakpointValue } from '@chakra-ui/react';
import { FaYoutube } from 'react-icons/fa';

interface YouTubeIconProps {
  size?: string | Record<string, string>;
  color?: string;
}

const YouTubeIcon = ({ size = '22px', color = 'currentColor' }: YouTubeIconProps) => {
  const iconSize = useBreakpointValue(
    typeof size === 'string' ? { base: size } : size
  ) || '22px';

  return <FaYoutube size={iconSize} color={color} />;
};

export default YouTubeIcon;
