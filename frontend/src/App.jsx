
import {useEffect,useState} from 'react'; import api from './api';
export default function App(){const[user,setUser]=useState(JSON.parse(localStorage.getItem('user')||'null'));if(!user)return <Login setUser={setUser}/>;return user.role==='master_admin'?<Admin/>:<Retailer user={user}/>}
const logout=()=>{localStorage.clear();location.reload()};
const rs=n=>'₹'+Number(n||0).toLocaleString('en-IN');
function Login({setUser}){const[f,setF]=useState({});const[err,setErr]=useState('');const go=async e=>{e.preventDefault();try{const{data}=await api.post('/auth/login',f);localStorage.setItem('token',data.token);localStorage.setItem('user',JSON.stringify(data.user));setUser(data.user)}catch(x){setErr(x.response?.data?.msg||'Is the backend running?')}};
return <div className="box login"><div className="card"><h1>🧾 Billing System</h1><p>Master Admin / Retailer Login</p><form onSubmit={go}><input placeholder="Email" onChange={e=>setF({...f,email:e.target.value})}/><input type="password" placeholder="Password" onChange={e=>setF({...f,password:e.target.value})}/><button style={{width:'95%'}}>Login →</button></form><p style={{color:'red'}}>{err}</p></div></div>}
function Stats({items}){return <div className="grid">{items.map(([l,v])=><div className="stat" key={l}>{l}<b>{v}</b></div>)}</div>}
function Admin(){const[d,setD]=useState({});const[list,setList]=useState([]);const[q,setQ]=useState('');const[f,setF]=useState({days:30});const[sel,setSel]=useState(null);const[bills,setBills]=useState([]);
const load=()=>{api.get('/admin/dashboard').then(r=>setD(r.data));api.get('/admin/retailers').then(r=>setList(r.data))};useEffect(load,[]);
const shown=list.filter(u=>(u.shopName+u.email+u.phone).toLowerCase().includes(q.toLowerCase()));
return <div className="box"><div className="top"><h1>👑 Master Admin</h1><button className="gray" onClick={logout}>Logout</button></div>
<Stats items={[['Total Retailers',d.totalRetailers||0],['Active',d.active||0],['Expired',d.expired||0],['Total Sales',rs(d.totalSale)],['Total Bills',d.totalBills||0]]}/>
<div className="card"><h3>➕ Add New Retailer</h3><form onSubmit={async e=>{e.preventDefault();try{await api.post('/admin/retailers',f);alert('Retailer created successfully');e.target.reset();load()}catch(x){alert(x.response.data.msg)}}}>
{['shopName','ownerName','phone','email','password'].map(k=><input key={k} required placeholder={k} onChange={e=>setF({...f,[k]:e.target.value})}/>)}
<select onChange={e=>setF({...f,days:+e.target.value})}><option value="7">7 din trial</option><option value="30">30 din</option><option value="90">90 din</option><option value="365">1 saal</option></select><button>Add Retailer</button></form></div>
<div className="card"><input placeholder="🔍 Search shop / email / phone..." style={{width:'95%'}} onChange={e=>setQ(e.target.value)}/>
<table><thead><tr><th>Shop</th><th>Status</th><th>Expiry</th><th>Sale</th><th>Action</th></tr></thead><tbody>
{shown.map(u=>{const exp=u.planExpiry&&new Date()>new Date(u.planExpiry);return <tr key={u._id}><td><b>{u.shopName}</b><br/><small>{u.ownerName} • {u.phone}<br/>{u.email}</small></td>
<td><span className={'badge '+(exp?'yellow':u.isActive?'':'red')}>{exp?'Expired':u.isActive?'Active':'Blocked'}</span></td><td>{u.planExpiry?.slice(0,10)}</td><td>{rs(u.totalSale)}<br/><small>{u.totalBills} bills</small></td>
<td><button className="small" onClick={async()=>{setSel(u);setBills((await api.get('/admin/retailers/'+u._id+'/bills')).data)}}>View</button>
<button className={'small '+(u.isActive?'red':'green')} onClick={async()=>{await api.patch('/admin/retailers/'+u._id,{isActive:!u.isActive});load()}}>{u.isActive?'Block':'Unblock'}</button>
<button className="small" onClick={async()=>{await api.patch('/admin/retailers/'+u._id,{addDays:30});load()}}>+30 Days</button></td></tr>})}
</tbody></table></div>
{sel&&<div className="card"><h3>{sel.shopName} - Recent Bills</h3>{bills.length?bills.map(b=><div key={b._id}>{new Date(b.createdAt).toLocaleString()} — {b.customerName||'Customer'} — <b>{rs(b.grandTotal)}</b></div>):'No bills yet'}</div>}
</div>}
function Retailer({user}){const[d,setD]=useState({});const[products,setProducts]=useState([]);const[bills,setBills]=useState([]);const[customers,setCustomers]=useState([]);const[p,setP]=useState({});const[c,setC]=useState({});const[cart,setCart]=useState([]);const[cust,setCust]=useState('');const[q,setQ]=useState('');const[discount,setDiscount]=useState(0);const[gst,setGst]=useState(true);const[last,setLast]=useState(null);
const load=()=>{api.get('/shop/dashboard').then(r=>setD(r.data));api.get('/shop/products').then(r=>setProducts(r.data));api.get('/shop/bills').then(r=>setBills(r.data));api.get('/shop/customers').then(r=>setCustomers(r.data))};useEffect(load,[]);
const sub=cart.reduce((a,i)=>a+i.price*i.qty,0);const tax=gst?Math.round((sub-discount)*.18):0;
const addCart=x=>setCart(prev=>{const f=prev.find(i=>i.productId===x._id);return f?prev.map(i=>i.productId===x._id?{...i,qty:i.qty+1}:i):[...prev,{productId:x._id,name:x.name,price:x.price,qty:1}]});
const makeBill=async()=>{if(!cart.length)return alert('Please add a product');const{data}=await api.post('/shop/bills',{customerName:cust,items:cart,discount,gst});setLast(data);setCart([]);setDiscount(0);load()};
return <div className="box"><div className="top"><div><h1>🏪 {user.shopName}</h1><span className="badge">Plan expires: {user.planExpiry?.slice(0,10)}</span></div><button className="gray" onClick={logout}>Logout</button></div>
<Stats items={[['Today Sales',rs(d.todaySale)],['Total Sales',rs(d.totalSale)],['Total Bills',d.totalBills||0],['Products',d.products||0]]}/>
{products.filter(x=>x.stock<=5).length>0&&<div className="card" style={{background:'#fff7ed'}}>⚠️ <b>Low Stock:</b> {products.filter(x=>x.stock<=5).map(x=>`${x.name} (${x.stock})`).join(', ')}</div>}
<div className="card"><h3>📦 Products</h3><input placeholder="Name" onChange={e=>setP({...p,name:e.target.value})}/><input type="number" placeholder="Price" onChange={e=>setP({...p,price:+e.target.value})}/><input type="number" placeholder="Stock" onChange={e=>setP({...p,stock:+e.target.value})}/><button onClick={async()=>{await api.post('/shop/products',p);load()}}>Add</button>
<input placeholder="🔍 Search product" onChange={e=>setQ(e.target.value)}/>
{products.filter(x=>x.name.toLowerCase().includes(q.toLowerCase())).map(x=><div key={x._id} style={{padding:8,borderBottom:'1px solid #eee'}}><b>{x.name}</b> — {rs(x.price)} • Stock {x.stock}
<button className="small" onClick={()=>addCart(x)}>Add to Bill +</button>
<button className="small gray" onClick={async()=>{const price=prompt('New price',x.price);const stock=prompt('New stock',x.stock);if(price)await api.put('/shop/products/'+x._id,{price:+price,stock:+stock});load()}}>Edit</button>
<button className="small red" onClick={async()=>{if(confirm('Deleted?'))await api.delete('/shop/products/'+x._id);load()}}>Deleted</button></div>)}</div>
<div className="card"><h3>🧾 New Invoice</h3><input placeholder="Customer name" onChange={e=>setCust(e.target.value)}/>
{cart.map((i,idx)=><div key={idx}>{i.name} — {rs(i.price)} <button className="small" onClick={()=>setCart(cart.map((x,j)=>j===idx?{...x,qty:Math.max(1,x.qty-1)}:x))}>-</button> {i.qty} <button className="small" onClick={()=>setCart(cart.map((x,j)=>j===idx?{...x,qty:x.qty+1}:x))}>+</button> = <b>{rs(i.price*i.qty)}</b> <button className="small red" onClick={()=>setCart(cart.filter((_,j)=>j!==idx))}>×</button></div>)}
<div>Subtotal: {rs(sub)} | Discount: <input type="number" style={{width:90}} value={discount} onChange={e=>setDiscount(+e.target.value)}/> | <label><input type="checkbox" checked={gst} onChange={e=>setGst(e.target.checked)}/> GST 18% ({rs(tax)})</label></div>
<h3>Total: {rs(sub-discount+tax)}</h3><button className="green" onClick={makeBill}>Generate Invoice</button></div>
{last&&<div className="card" id="invoice"><h2>{user.shopName}</h2><p>{new Date(last.createdAt).toLocaleString()}<br/>Customer: {last.customerName||'-'}</p>{last.items.map((i,idx)=><div key={idx}>{i.name} × {i.qty} = {rs(i.total)}</div>)}<hr/>Discount: {rs(last.discount)}<br/>GST: {rs(last.gst)}<h3>Total: {rs(last.grandTotal)}</h3><button onClick={()=>window.print()}>🖨️ Print / PDF</button></div>}
<div className="card"><h3>👥 Customers</h3><input placeholder="Name" onChange={e=>setC({...c,name:e.target.value})}/><input placeholder="Phone" onChange={e=>setC({...c,phone:e.target.value})}/><button onClick={async()=>{await api.post('/shop/customers',c);load()}}>Add</button>{customers.map(x=><div key={x._id}>{x.name} — {x.phone}</div>)}</div>
<div className="card"><h3>🕘 Previous Invoices</h3>{bills.map(b=><div key={b._id}>{new Date(b.createdAt).toLocaleString()} — {b.customerName||'Customer'} — <b>{rs(b.grandTotal)}</b> <button className="small" onClick={()=>setLast(b)}>View/Print</button></div>)}</div>
</div>}

