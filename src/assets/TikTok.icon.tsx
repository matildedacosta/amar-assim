import { useBreakpointValue } from '@chakra-ui/react';
import { FaTiktok } from 'react-icons/fa';

interface TikTokIconProps {
  size?: string | Record<string, string>;
  color?: string;
}

const TikTokIcon = ({ size = "22px", color = "currentColor" }: TikTokIconProps) => {
  // Use Chakra's hook to resolve responsive values based on current breakpoint
  const iconSize = useBreakpointValue(
    typeof size === 'string' ? { base: size } : size
  ) || '22px';

  return <FaTiktok size={iconSize} color={color} />;
};

export default TikTokIcon;
