import { Container } from "react-bootstrap";
import { Navegacao } from "../components/Navegacao";

const Home = () => {
    return(
        <div>
            <Navegacao  />
            <Container className='mt-2'>
            <h1>Home</h1>
            <p>Bem-vindo à página inicial!</p>
            </Container>
        </div>
    )
}

export { Home };