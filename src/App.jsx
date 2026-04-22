import { useEffect, useState } from 'react';
import axios from 'axios';
import UserCard from './components/UserCard';
import TransferForm from './components/TransferForm';
import History from './components/History';
function App() {
  const [user,setUser]=useState([]);
  const [message,setMessage]=useState(null);
  const [isError,setIsError]=useState(false);
  const [id,setId]=useState("");
  const [sent,setSent]=useState([]);
  const [received,setReceived]=useState([]);
  const [inputId,setInputId]=useState();
  
useEffect(()=>{fetchUser(); },[]);
const BASE="http://127.0.0.1:8000/api"
const fetchUser = async () =>{
    const res =  await axios.get(`${BASE}/users/`);
    setUser(res.data);
};
const handleHistory = async (id) =>{
  
   const res = await axios.get(`${BASE}/history/${id}`);
   const history = res.data;
  
   setId(res.data);
   setSent(history.sent);
   setReceived(history.received)
};

   
const handleTransfer = async ({senderId,receiverId,amount}) =>{
    setMessage(null);
    try{
      const res = await axios.post(`${BASE}/transfer/`,{
        sender_id :senderId,
        receiver_id :receiverId,
        amount :amount
      });
      setMessage(
        `Sent $${amount} successfully! ${res.data.sender.name} 
        new_balance :$${res.data.sender.new_balance}` 
      );
      setIsError(false);
      fetchUser();

    }catch(err){
      setMessage(`${err.response?.data?.error || "Something went worng"}`);
      setIsError(true);
    }
};
    return (
    <div style={{ padding :'2rem' ,maxWidth:"800px" ,margin:'0 auto' ,fontFamily:'sans-serif'}}>
     <h1> E-WALLET</h1>
     <div style={{ display:'flex', gap:'1rem' ,marginBottom:'2rem'}}>
     {user.map((u)=> <UserCard key={u.id} user={u} />
     
     )}
     </div>
    <TransferForm users={user} onTransfer={handleTransfer} />
    <input type="number" value={inputId}
     placeholder="Enter the number" onChange={e => setInputId(e.target.value)} />
    <button onClick={() => handleHistory(inputId)}>Search</button>
    <History   transactions={sent} title="Sent Payments" />
    <History   transactions={received}  title="Received Payments"/>
    {message && (
      <p style={{
        marginTop:'1rem' ,padding:'1rem',background:isError?"#ffe0e0":"e0ffe0",
        borderRadius:'6px',
        color: isError?"red":'green'
      }}>
        {message}
      </p>
    )}
    </div>
  );
}

export default App;
