import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { login } from '../redux/slices/authSlice';
import { Box, Button, Input, Heading, Flex } from '@chakra-ui/react';

export default function Login() {
  const [username, setUsername] = useState('');
  const dispatch = useDispatch();

  const handleLogin = (e) => {
    e.preventDefault();
    if (username.trim()) {
      dispatch(login({ name: username }));
    }
  };

  return (
    <Flex height="100vh" alignItems="center" justify="center" bg="gray.100">
      <Box p={8} bg="white" rounded="lg" shadow="md" width="400px">
        <Heading mb={6} textAlign="center" size="lg">Task Manager Login</Heading>
        <form onSubmit={handleLogin}>
          <Input 
            placeholder="Enter Username" 
            mb={4} 
            value={username}
            onChange={(e) => setUsername(e.target.value)} 
            isRequired
          />
          <Button type="submit" colorScheme="blue" width="full">Login</Button>
        </form>
      </Box>
    </Flex>
  );
}