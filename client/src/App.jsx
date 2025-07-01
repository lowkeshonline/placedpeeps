import React from 'react';
import { Button, Container, Heading , Text } from '@chakra-ui/react';

function App() {

  console.log("App rendered");

  return (
    <Container>
      <div style={{ padding: '2rem' }}>
      <Heading>Chakra UI is ready to go 🚀</Heading>
      <Text>Hello</Text>
      <Button colorScheme="red" mt={4}>Click Me</Button>
    </div>
    </Container>
  );
}

export default App;