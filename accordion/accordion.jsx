import { useState } from "react"
import data from './data.js'
import './style.css'
export function Accordion(){
    const [selected, setSelected] = useState(null);
    const [enableMultipleSelection, setEnableMultipleSelection] = useState(false);
    const [multiple, setMultiple] = useState([]);

    const handleSingleSelection = (id) =>{
        console.log(id)
        setSelected(id === selected ? null : id)

    }

    function handleMultipleSelection(id){
        let cpyMultiple = [...multiple]
        let currentMultipleIndex = cpyMultiple.indexOf(id)
        if(currentMultipleIndex === -1) cpyMultiple.push(id)
        else{
            cpyMultiple.splice(currentMultipleIndex, 1)
        }
        setMultiple(cpyMultiple)
        
    }

    return (
    <div className="wrapper">
        <button className="btn" onClick={() => setEnableMultipleSelection(!enableMultipleSelection)}>Enable Multiple Selection</button>
        <div className="accordion">
                {data.map((dataItem) => <div className="item">
                    <div 
                        className="title" 
                        key={dataItem.id} 
                        onClick={enableMultipleSelection ? () => handleMultipleSelection(dataItem.id) : () => handleSingleSelection(dataItem.id)}
                    >
                        {dataItem.title}
                        <span>+</span>
                    </div>
                        {enableMultipleSelection ? multiple.indexOf(dataItem.id) !== -1 && <div className="content">{dataItem.content}</div> : 
                            dataItem.id === selected && <div className="content">{dataItem.content}</div>
                        }
                </div>)}
            </div>
        </div>
    )
}