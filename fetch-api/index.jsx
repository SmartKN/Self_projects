import { useEffect, useState } from "react"


function FetchApi(){
        const [data, setData] = useState({});
        const dataExtracted = async () => {
            let response = await fetch('https://jsonplaceholder.typicode.com/users')
            setData(response.json())
            console.log(data)
        }
        useEffect(()=>{
            dataExtracted()
        },[])

    return(
        <div>
            sample response
        </div>
    )
};

export default FetchApi;