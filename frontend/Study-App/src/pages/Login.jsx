import {useState} from "react";
import './login.css'

function Login(){
    const [username, setUsername] = useState("");
    const [password,setPassword] = useState("");
    const [error,setError] = useState("");

    function submit(e){
        e.preventDefault();
        if(!username||!password){ // if either are empty
            setError("Username and Password are Required");
        }else{
            //http request for login
        }
    }
    
    
    return(
        <div>

            <h1>
                Login to Hive Up
            </h1>
            <form onSubmit={submit}>
                <label>Username
                    <input type = "text"
                    value = {username}
                    onChange={e=>setUsername(e.target.value)}
                    />
                </label>
                <label>Password
                    <input type = "password"
                    value = {password}
                    onChange={e=>setPassword(e.target.value)}
                    />
                </label>
                <button type ="submit">Login</button>
            </form>
            <button>Create an Account</button>
            {error && <p>{error}</p>}
        </div>
    )

}
export default Login