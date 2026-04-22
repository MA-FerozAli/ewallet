import { useState } from "react";

function TransferForm({ users , onTransfer }){
    const [senderId,setSenderId]=useState('');
    const [receiverId,setReceiverId]=useState('');
    const [amount,settAmount]=useState('');
    const handleClick =() =>{
        if (!senderId || !receiverId || !amount) return;
        onTransfer({senderId,receiverId,amount:parseFloat(amount)});
        settAmount('');
    };
    const inputStyle ={
        padding:'10px', fontSize:'1rem',border:'1px solid #ccc',borderRadius:'6px',width:'100%'
    };
    return(
        <div style={{background:"#f9f9f9",padding:'1.5rem',borderRadius:'8px' }}>
            <h2>Send Credits</h2>
            <div style={{ display:'flex' ,gap:'1rem',marginBottom:'1rem'}}>
                <div style={{ flex:1}}>
                <label >From</label>
                <select value={senderId} onChange={(e)=>setSenderId(e.target.value)}>
                 <option value="">Select Sender</option>
                {users.map(u => (
                    <option key={u.id} value={u.id}>{u.name}  (${u.balance})</option>
                ))}
               
                </select>
                </div>
            <div style={{ flex:1 }}>
                <label >To</label>
                <select value={receiverId} onChange={(e)=>setReceiverId(e.target.value)}>
                 <option value="">Select Receiver</option>
                {users.map(u => (
                    <option key={u.id} value={u.id}>{u.name}  (${u.balance})</option>
                ))}
               
                </select>
            </div>
            </div>
            <div style={{ flex:1}}>
                <label>Amount</label>
                <input type="number" value={amount} onChange={e =>settAmount(e.target.value)}
                placeholder="Enter Amount"
                style={inputStyle} />
            </div>
     <button 
     onClick={handleClick} style={{
        padding:'12px 24px',background:'#4a90e2',
        color:'white',border:'none',
        borderRadius:'6px',fontSize:'1rem ',cursor:'pointer'
     }}>Send Credits</button>
        </div>
    );
}
export default TransferForm;