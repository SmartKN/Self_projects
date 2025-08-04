import { useState } from 'react'
import { FaStar } from 'react-icons/fa'
import './style.css'

export default function StarRating({ noOfStars = 5 }) {
    const [rating, setRating] = useState(0);
    const [hover, setHover] = useState(0);

    function handleClick(id){
        setRating(id)
    }
    function handleMouseOver(id){
        setHover(id)
    }
    function handleMouseLeave(){
        setHover(hover)
    }
    

    return (
        <div className='star-rating'>
            {[...Array(noOfStars)].map((_,index) => {
                index += 1
                return (
                    <FaStar
                        key={index}
                        onClick={() => handleClick(index)}
                        onMouseOver={() => handleMouseOver(index)}
                        onMouseLeave={() => handleMouseLeave()}
                        size={40}
                        className={index <= (hover || rating) ? 'active' : 'inactive'}
                    />
                )
            })}
        </div>
    )
}