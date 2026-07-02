import { useSelector, useDispatch } from 'react-redux';
import { logout } from './redux/slices/authSlice';
import Login from './components/Login';
import AddTask from './components/AddTask';
import TaskList from './components/TaskList';
import { Box, Container, Flex, Heading, Button, Text } from '@chakra-ui/react';

function App() {
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  // Protect the dashboard: If not logged in, show Login screen
  if (!isAuthenticated) {
    return <Login />;
  }

  // Dashboard UI (Accessible only when authenticated)
  return (
    <Box minH="100vh" bg="gray.50" pt={8}>
      <Container maxW="container.xl">
        
        {/* Navigation / Header */}
        <Flex justify="space-between" align="center" mb={8} bg="white" p={4} rounded="lg" shadow="sm">
          <Heading size="lg" color="blue.600">Task Manager</Heading>
          <Flex align="center" gap={4}>
            <Text fontWeight="bold">Welcome, {user?.name}</Text>
            <Button colorScheme="red" variant="outline" size="sm" onClick={() => dispatch(logout())}>
              Logout
            </Button>
          </Flex>
        </Flex>

        {/* Dashboard Content */}
        <AddTask />
        <TaskList />

      </Container>
    </Box>
  );
}

export default App;
