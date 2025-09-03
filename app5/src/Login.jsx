import { useNavigate } from "react-router-dom"
import { useState } from "react"
import { Link } from "react-router-dom"

function Login(){
    const navigate = useNavigate()

    const [rol,setRol] = useState("")

    const enviar = () =>{

        if (rol === "") {
            Swal.fire({
                icon: "error",
                title: "Rol no seleccionado",
            });
            return
        }

        navigate('/home', {state: rol})
    }

    return(
        <div id="log">
            <h2>Login</h2>
            <form>
                <label>Correo:</label>
                <br />
                <input type="email" />
                <br />
                <label>Contraseña:</label>
                <br />
                <input type="password"/>
                <br />
                <label>Rol:</label>
                <br />
                <select onChange={(event)=>setRol(event.target.value)}>
                    <option value="">Seleccione un rol</option>
                    <option value="Admin">Admin</option>
                    <option value="Usuario">Usuario</option>
                    <option value="Editor">Editor</option>
                </select>
                <br /><br />
                <button type="button" onClick={enviar}>Aceptar</button>
            </form>
            <br />
            <Link to="/home" state={rol}>Click para ir a Home con rol de: {rol}</Link>
        </div>
    )
}

export default Login