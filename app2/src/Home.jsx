import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";

function Home(){
    const location = useLocation()
    
    const navigate = useNavigate()
    const llevarhome = () => {
        navigate('/')
    }

    const rol = location.state
    return(
        <div id="welcome">
            <h1>Bienvenido a la pagina Home </h1> 
            <h2>🙀 {rol} 🙀</h2>
            <br />
            <button onClick={llevarhome}>Volver</button>

        </div>
    )
}

export default Home