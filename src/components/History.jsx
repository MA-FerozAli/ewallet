

function History({ transactions,title}){
    
    
    return(
        <div style={{ marginBottom:'30px'}}>
               <h3>{title}</h3>
            <table border='1' style={{ width:'100%' ,borderCollapse:'collapse' ,textAlign:'left' }}>
                <thead>
                   <tr style={{backgroundColor:'#f2f2f2'}}>
                        <th>ID</th>
                        <th>Sender_ID</th>
                        <th>Sender Name</th>
                        <th>Receiver_ID</th>
                        <th>Receiver Name</th>
                        <th>Amount</th>
                        <th>Created_at</th>
                    </tr>
                </thead>
                <tbody>
                    {transactions.length >0 ?(
                       transactions.map((transaction) => (<tr>
                            <td> {transaction.id}</td>
                            <td>{transaction.sender}</td>
                            <td>{transaction.sender_name}</td>
                            <td>{transaction.receiver}</td>
                            <td>{transaction.receiver_name}</td>
                            <td>${transaction.amount}</td>
                            <td>{new Date(transaction.created_at).toLocaleString()}</td>
                            </tr>
                        ))
                    ):(
                        <tr>
                            <td colSpan="5" style={{textAlign:'center'}}> No Transactions found</td>
                        </tr>
                    )} 
                </tbody>
            </table>
        </div>
    );
};
export default History;