import { Box, BoxProps } from '@chakra-ui/react';
import { useEffect, useRef, useState } from 'react';

interface ScrollShadowBoxProps extends BoxProps {
  children: React.ReactNode;
}

const ScrollShadowBox = ({ children, sx, ...props }: ScrollShadowBoxProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isScrollable, setIsScrollable] = useState(false);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    // Function to check if content is scrollable
    const checkScrollable = () => {
      const hasOverflow = element.scrollHeight > element.clientHeight;
      setIsScrollable(hasOverflow);
    };

    // Initial check
    checkScrollable();

    // Use ResizeObserver to detect size changes
    const resizeObserver = new ResizeObserver(() => {
      checkScrollable();
    });

    resizeObserver.observe(element);

    // Cleanup
    return () => {
      resizeObserver.disconnect();
    };
  }, [children]);

  return (
    <Box
      ref={containerRef}
      position="relative"
      {...props}
      sx={sx}
    >
      {children}
      {isScrollable && (
        <Box
          position="sticky"
          bottom={0}
          alignSelf="flex-end"
          width="100%"
          height="60px"
          pointerEvents="none"
          zIndex={10}
          background={`
            linear-gradient(
              transparent,
              var(--chakra-colors-brand-darkBrown) 90%
            ) center bottom,

            radial-gradient(
              farthest-side at 50% 100%,
               var(--chakra-colors-brand-lightBeige),
              transparent
            ) center bottom
          `}
          backgroundRepeat="no-repeat"
          backgroundSize="100% 40px, 100% 14px"
        />
      )}
    </Box>
  );
};

export default ScrollShadowBox;
