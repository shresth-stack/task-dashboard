import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTask } from '../redux/slices/taskSlice';
import { 
  Button, Modal, ModalOverlay, ModalContent, ModalHeader, ModalBody, 
  ModalCloseButton, Input, Select, FormControl, FormLabel, useDisclosure 
} from '@chakra-ui/react';

export default function AddTask() {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const dispatch = useDispatch();
  
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('Pending');

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(addTask({
      id: Date.now().toString(),
      title,
      description,
      status
    }));
    setTitle('');
    setDescription('');
    setStatus('Pending');
    onClose();
  };

  return (
    <>
      <Button colorScheme="blue" onClick={onOpen}>+ Add New Task</Button>

      <Modal isOpen={isOpen} onClose={onClose}>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Add a Task</ModalHeader>
          <ModalCloseButton />
          <ModalBody pb={6}>
            <form onSubmit={handleSubmit}>
              <FormControl mb={4} isRequired>
                <FormLabel>Title</FormLabel>
                <Input value={title} onChange={(e) => setTitle(e.target.value)} />
              </FormControl>
              
              <FormControl mb={4} isRequired>
                <FormLabel>Description</FormLabel>
                <Input value={description} onChange={(e) => setDescription(e.target.value)} />
              </FormControl>

              <FormControl mb={4}>
                <FormLabel>Status</FormLabel>
                <Select value={status} onChange={(e) => setStatus(e.target.value)}>
                  <option value="Pending">Pending</option>
                  <option value="Completed">Completed</option>
                </Select>
              </FormControl>

              <Button type="submit" colorScheme="blue" width="full">Save Task</Button>
            </form>
          </ModalBody>
        </ModalContent>
      </Modal>
    </>
  );
}
