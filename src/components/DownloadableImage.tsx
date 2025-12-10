'use client';
import { Box, IconButton } from '@chakra-ui/react';
import Image from 'next/image';
import { FiDownload } from 'react-icons/fi';

interface DownloadableImageProps {
  optimizedSrc: string;
  originalSrc: string;
  alt: string;
  width: number;
  height: number;
}

const DownloadableImage = ({
  optimizedSrc,
  originalSrc,
  alt,
  width,
  height,
}: DownloadableImageProps) => {
  const handleDownload = () => {
    // Create a temporary link element and trigger download
    const link = document.createElement('a');
    link.href = originalSrc;
    link.download = originalSrc.split('/').pop() || 'image.jpg';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Box
      position="relative"
      width="100%"
      height="auto"
      role="group"
      sx={{
        // Always show button on touch devices
        '@media (hover: none)': {
          '& .download-button': {
            opacity: 1,
          },
        },
        // Show on hover for devices with hover capability
        '@media (hover: hover)': {
          '& .download-button': {
            opacity: 0,
            transition: 'opacity 0.2s ease-in-out',
          },
          '&:hover .download-button': {
            opacity: 1,
          },
        },
      }}
    >
      <Image
        src={optimizedSrc}
        alt={alt}
        width={width}
        height={height}
        style={{
          width: '100%',
          height: 'auto',
          borderRadius: '6px',
        }}
      />
      <IconButton
        className="download-button"
        aria-label={`Download ${alt}`}
        icon={<FiDownload />}
        onClick={handleDownload}
        position="absolute"
        top={2}
        right={2}
        size="sm"
        colorScheme="whiteAlpha"
        backgroundColor="brand.darkBrown"
        color="brand.lightBeige"
        _hover={{
          backgroundColor: 'brand.veryDarkBrown',
        }}
        _active={{
          backgroundColor: 'brand.veryDarkBrown',
        }}
      />
    </Box>
  );
};

export default DownloadableImage;
