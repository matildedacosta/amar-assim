import { useBreakpointValue } from '@chakra-ui/react';
import { FiInstagram } from 'react-icons/fi';

interface InstagramIconProps {
  size?: string | Record<string, string>;
  color?: string;
}

const InstagramIcon = ({ size = "26px", color = "currentColor" }: InstagramIconProps) => {
  // Use Chakra's hook to resolve responsive values based on current breakpoint
  const iconSize = useBreakpointValue(
    typeof size === 'string' ? { base: size } : size
  ) || '26px';

  return <FiInstagram size={iconSize} color={color} />;
};

export default InstagramIcon;
