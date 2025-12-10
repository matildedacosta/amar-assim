import {
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalHeader,
  ModalOverlay,
} from '@chakra-ui/react';
import { ReactNode, useEffect } from 'react';

interface AppModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}

const AppModal = ({ isOpen, onClose, title, children }: AppModalProps) => {
  // Stop all audio elements when modal closes
  useEffect(() => {
    if (!isOpen) {
      const audioElements = document.querySelectorAll('audio');
      audioElements.forEach((audio) => {
        audio.pause();
        audio.currentTime = 0;
      });
    }
  }, [isOpen]);

  return (
    <Modal
      isCentered
      isOpen={isOpen}
      onClose={onClose}
      size={{ base: 'full', md: 'full', lg: '3xl' }}
    >
      <ModalOverlay />
      <ModalContent
        id="app-modal"
        data-testid="app-modal"
        bg="brand.darkBrown"
        maxH={{ base: '90vh', md: '90vh', lg: '85vh' }}
      >
        <ModalHeader
          id="app-modal-header"
          data-testid="app-modal-header"
          fontSize={{ base: '0.75rem', md: '1rem', lg: '1.125rem' }}
          color="brand.lightBeige"
        >
          {title}
        </ModalHeader>
        <ModalCloseButton color="brand.lightBeige" />
        <ModalBody
          display="flex"
          flexDirection="column"
          paddingBottom={{ base: '1rem', md: '1.5rem', lg: '2rem' }}
          color="brand.lightBeige"
          overflow="hidden"
          minHeight="0"
        >
          {children}
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};

export default AppModal;
