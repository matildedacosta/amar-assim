import {
  Image,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalHeader,
  ModalOverlay,
} from '@chakra-ui/react';

interface ContactsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ContactsModal = ({ isOpen, onClose }: ContactsModalProps) => {
  return (
    <Modal isCentered isOpen={isOpen} onClose={onClose} size="xl">
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Contactos</ModalHeader>
        <ModalCloseButton />
        <ModalBody paddingBottom="1.5rem">
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <p style={{ fontWeight: 600 }}>email:</p>
            <p>matilde.artistmanagement@gmail.com</p>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <p style={{ fontWeight: 600 }}>telemóvel:</p>
            <p>+351 913 598 013</p>
          </div>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};

export default ContactsModal;
