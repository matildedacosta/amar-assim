import {
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalHeader,
  ModalOverlay,
  VStack,
  HStack,
  Text,
} from '@chakra-ui/react';

interface ContactsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ContactsModal = ({ isOpen, onClose }: ContactsModalProps) => {
  return (
    <Modal isCentered isOpen={isOpen} onClose={onClose} size="xl">
      <ModalOverlay />
      <ModalContent id="contacts-modal" data-testid="contacts-modal">
        <ModalHeader
          id="contacts-modal-header"
          data-testid="contacts-modal-header"
          fontSize={{ base: '0.75rem', md: '1rem', lg: '1.125rem' }}
        >
          Contactos
        </ModalHeader>
        <ModalCloseButton />
        <ModalBody paddingBottom={{ base: '1rem', md: '1.5rem', lg: '2rem' }}>
          <VStack
            id="contacts-info-container"
            data-testid="contacts-info-container"
            align="start"
            spacing={{ base: 2, md: 3, lg: 3 }}
            fontSize={{ base: '0.75rem', md: '0.875rem', lg: '1rem' }}
          >
            <HStack spacing={2} id="email-contact" data-testid="email-contact">
              <Text fontWeight={600}>email:</Text>
              <Text>matilde.artistmanagement@gmail.com</Text>
            </HStack>
            <HStack spacing={2} id="phone-contact" data-testid="phone-contact">
              <Text fontWeight={600}>telemóvel:</Text>
              <Text>+351 913 598 013</Text>
            </HStack>
          </VStack>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};

export default ContactsModal;
