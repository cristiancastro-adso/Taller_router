import { useNavigate } from "react-router-dom"
import { useState } from "react"

function Login(){
    const navigate = useNavigate()

    const [correo,setCorreo] = useState("")
    const [contra,setContra] = useState("")
    const [rol,setRol] = useState("")

    const enviar = () =>{
        navigate('/Home/' + rol)
    }

    return(
        <div id="log">
            <h2>Login</h2>
            <form onSubmit={enviar}>
                <label>Correo:</label>
                <br />
                <input type="email" onChange={(event)=>setCorreo(event.target.value)}/>
                <br />
                <label>Contraseña:</label>
                <br />
                <input type="password" onChange={(event)=>setContra(event.target.value)}/>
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
                <button type="submit">Aceptar</button>
            </form>
        </div>
    )
}

export default Login