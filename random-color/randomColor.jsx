import { useEffect, useState } from 'react';
import './style.css'

function randomColor(){
    const [random, setRandom] = useState('#000');
    const [randomRGB, setrandomRGB] = useState('rgb(60, 60, 60)');
    const [enabledRGBColor, setEnabledRGBColor] = useState(false);
    let randomCode = enabledRGBColor ? randomRGB : random


    useEffect(() => {
        document.body.style.backgroundColor =  randomCode 
    },[randomCode])

    function utility(len){
        let res = Math.floor(Math.random() * len)
        return res
    }
    
    function randomHEXColorGenerator(){
        let length = 0xFFFFFF
         let random =  '#' + (utility(length)).toString(16)
         setRandom(random)
         
    }
    function randomRGBColorGenerator(){
        let length = 255
        let randomRGB = 'rgb' + '(' + (utility(length)) + ',' + (utility(length)) + ',' + (utility(length)) + ')'
        setrandomRGB(randomRGB)
        
    }

    return(
        <div>
            <button onClick={() =>setEnabledRGBColor(!enabledRGBColor)}>create RGB Color</button> <br /> <br />
            <button onClick={() =>setEnabledRGBColor(false)}>create HEX Color</button> <br /> <br />
            <button className="btn-random" 
                    onClick={enabledRGBColor ? () => randomRGBColorGenerator() : () => randomHEXColorGenerator()}
            >
                Generate Random Color</button>
            <div className='state'>{enabledRGBColor ? randomRGB : random}</div>
            <h1 style={{color: '#fff'}}>{enabledRGBColor ? 'RGB Color' : 'HEX Color'}</h1>
        </div>
    )
}

export default randomColor;