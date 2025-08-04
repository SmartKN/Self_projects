import { useEffect, useState } from "react"


export default function ImageSlider({url, limit, page}){
    const [image, setImage] = useState([]);
    const [currentSlide, setCurrentSlide] = useState(0);
    const [error, setError] = useState();
    const [loading, setLoading] = useState(false)

    async function fetchImages(getURL){
        try{
            setLoading(true)
            const response = await fetch(`${getURL}?page=${page}&limit=${limit}`)
            const data = await response.json();
            if(data){
                setImage(data)
                setLoading(false)
            }
            
        }catch(e){
            setError(e.message)
            setLoading(false)
        }
    }

    useEffect(() => {
        if(url !== '') fetchImages(url) 
    },[url])
    console.log(image);
    
    if(error !== null){
        return <div>Error Occured {error}</div>
    }

    if(loading){
        return <div>Loading ...</div>
    }

    return(
        <div className="container">
            
        </div>
    )
}