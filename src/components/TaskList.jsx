import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchTasks, updateTaskStatus, deleteTask, setFilter } from '../redux/slices/taskSlice';
import { 
  Box, Grid, Card, CardHeader, CardBody, CardFooter, Heading, Text, 
  Button, Badge, Select, Spinner, Flex, Alert, AlertIcon 
} from '@chakra-ui/react';

export default function TaskList() {
  const dispatch = useDispatch();
  const { tasks, loading, error, filter } = useSelector((state) => state.tasks);

  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);

  // Part E: Filtering
  const filteredTasks = tasks.filter(task => {
    if (filter === 'All Tasks') return true;
    return task.status === filter;
  });

  // Part F: Loading / Error States
  if (loading) return <Flex justify="center" p={10}><Spinner size="xl" /></Flex>;
  if (error) return <Alert status="error"><AlertIcon />{error}</Alert>;

  return (
    <Box mt={6}>
      <Flex justify="space-between" mb={6} align="center">
        <Heading size="md">My Tasks</Heading>
        <Select width="200px" value={filter} onChange={(e) => dispatch(setFilter(e.target.value))}>
          <option value="All Tasks">All Tasks</option>
          <option value="Pending">Pending</option>
          <option value="Completed">Completed</option>
        </Select>
      </Flex>

      <Grid templateColumns={{ base: '1fr', md: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' }} gap={6}>
        {filteredTasks.map(task => (
          <Card key={task.id} shadow="sm" border="1px solid" borderColor="gray.200">
            <CardHeader pb={2}>
              <Flex justify="space-between">
                <Heading size="sm">{task.title}</Heading>
                <Badge colorScheme={task.status === 'Completed' ? 'green' : 'orange'}>
                  {task.status}
                </Badge>
              </Flex>
            </CardHeader>
            <CardBody py={2}>
              <Text color="gray.600">{task.description}</Text>
            </CardBody>
            <CardFooter pt={2}>
              <Flex justify="space-between" width="100%">
                <Button 
                  size="sm" 
                  colorScheme={task.status === 'Completed' ? 'gray' : 'green'}
                  onClick={() => dispatch(updateTaskStatus({ 
                    id: task.id, 
                    status: task.status === 'Completed' ? 'Pending' : 'Completed' 
                  }))}
                >
                  Mark {task.status === 'Completed' ? 'Pending' : 'Complete'}
                </Button>
                <Button size="sm" colorScheme="red" variant="ghost" onClick={() => dispatch(deleteTask(task.id))}>
                  Delete
                </Button>
              </Flex>
            </CardFooter>
          </Card>
        ))}
      </Grid>
    </Box>
  );
}
