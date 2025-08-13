import Button from 'react-bootstrap/Button';
import { Navegacao } from '../components/Navegacao';
import { useState } from 'react';
import { Container } from 'react-bootstrap';

const Counter = () => {
    const [count, setCount] = useState(0);

    const increment = () => {
        setCount(count + 1);
    };

    const decrement = () => {
        setCount(count - 1);
    };

    return (
        <div>
            <Navegacao />
            <Container className='mt-2'>
            <h1>Contador: {count}</h1>
            <Button onClick={increment} className='me-2'>Aumentar</Button>
            <Button onClick={decrement}>Diminuir</Button>
            </Container>
        </div>
    );
}

export { Counter };