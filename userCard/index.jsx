import { useState } from "react";
import './style.css'

function UserCard(){
    const [formdata, setFormData] = useState({
        name: "", age: "", email: ""
    });
    const [card, setCard] = useState([]);

    const handleChange = (e) => {
        const {name, value} = e.target;
        setFormData(prev=>({
            ...prev,[name]:[value]
        }));
    };

    const handleSubmit = () => {
        setCard(prev=>[...prev,{...formdata,id: Date.now()}]);
        setFormData({name: "", age: "", email: ""})
    };

    const handleRemove = (id) => {
        setCard(prev=> prev.filter(cards=>cards.id !== id));
    };

    return(
        <>
            <div className="body">
                <div>
                    <h1>Name</h1>
                    <input
                    type="text"
                    name="name"
                    onChange={handleChange}
                    value={formdata.name}
                    />
                </div>
                <div>
                    <h1>Age</h1>
                    <input
                    type="text"
                    name="age"
                    onChange={handleChange}
                    value={formdata.age}
                    />
                </div>
                <div>
                    <h1>Email</h1>
                    <input
                    type="text"
                    name="email"
                    onChange={handleChange}
                    value={formdata.email}
                    />
                </div>
                <button className="btn" onClick={handleSubmit}>Add</button>
            </div>
            {card.length > 0 && (
                <div>
                    {card.map((cards)=>(
                    <>
                        <div key={cards.id}>
                        {cards.name}
                        <button className="btn-danger" onClick={()=>handleRemove(cards.id)}>Remove</button>
                        </div>
                        <div>
                            {cards.age}
                        </div>
                        <div>
                            {cards.email}
                        </div>
                    </>
                    ))}
                </div>
            )}
        </>
    )
};

export default UserCard;