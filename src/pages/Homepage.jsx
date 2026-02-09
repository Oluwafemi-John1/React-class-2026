import axios from 'axios'
import { useState } from 'react'
import { Link } from 'react-router';


const Homepage = () => {
    const [data, setdata] = useState([]);

    const endpoint = 'http://jsonplaceholder.typicode.com/users'
    const checkInfo = () => {
        axios.get(endpoint)
        .then((result)=>{
            // console.log(result);
            if(result.status===200) {
                // console.log(result.data);
                setdata(result.data)
                console.log(data);
            } else {
                console.log('Network error');
            }
        })
        .catch((error)=>{
            console.log(error);
        })
    }

    return (
        <>
            <button onClick={checkInfo}>Check info</button>
            {
                data.map((info)=>(
                    <div key={info.id}>
                        <h1>{info.name}</h1>
                    </div>
                ))
            }
            <Link to="/signup">Go to Sign Up page</Link>
        </>
    )
}

export default Homepage