import { useEffect, useState } from "react";
import { Navegacao } from "../components/Navegacao";
import { Container } from "react-bootstrap";

function Users() {
    const [usuarios, setUsuarios] = useState([]);

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/users')
            .then(response => response.json())
            .then(data => setUsuarios(data))
            .catch(error => console.error('Erro ao buscar usuários:', error));
    }, []);
    return (
        <div>
            <Navegacao />
            <Container className='mt-2'>
            <h1>Lista de Usuários</h1>
            <ul>
                {usuarios.map(user => (
                    <li key={user.id}>
                        {user.name} - {user.email}
                    </li>
                ))}
            </ul>
            </Container>
        </div>
    );
}

export { Users };