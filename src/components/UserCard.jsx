function UserCard({ user }){
    const lowBalance =user.balance <100;
    return(
        <div style={{
            flex:1,
            background:lowBalance ? '#fff0f0':'#f0fff4',
            padding:'1rem',
            borderRadius:'8px',
            border:`1px solid ${lowBalance ?'#ffcccc':"#ccffcc"}`
        }}>
            <h3 style={{ margin :0}}>{user.name}</h3>
            <p  style={{
                fontSize:'1.5rem',fontWeight:'bold',
                color: lowBalance?'red':'green'
            }}> {user.balance} </p>
            {lowBalance && <p style={{
                color:'red',fontSize:'0.8rem'
            }}>low Balance</p>}
        </div>
    );
}
export default UserCard;