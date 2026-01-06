import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'


function DataInsert() {
  const navigate=useNavigate();
  const [rno,setRno]=useState('');
  const [sname,setSname]=useState('');
  const [smark,setSmark]=useState('');
  const [srank,setSrank]=useState('');
  const [finres,setFinres]=useState([]);

  const dis = (event)=>{
    if(event.target.id==='a')
      setRno(event.target.value)
    if(event.target.id==='b')
      setSname(event.target.value)
    if(event.target.id==='c')
      setSmark(event.target.value)
    if(event.target.id==='d')
      setSrank(event.target.value)
  }

  const result=()=>{
    const resjson = {
      rno:rno,
      sname:sname,
      smark:smark,
      srank:srank,
    }
    console.log('myjsone',resjson)
    setFinres([resjson,...finres])
  }

    return (
    <div>
        <h1>Data Insert </h1>
        <input id='a' type='text' onChange={(ev)=>dis (ev)} placeholder='Enter Student Roll no.' value={rno}></input> <br></br>
        <input id='b' type='text' onChange={(ev)=>dis (ev)} placeholder='Enter Student Name' value={sname}></input>  <br></br>
        <input id='c' type='text' onChange={(ev)=>dis (ev)} placeholder='Enter Student Mark' value={smark}></input>  <br></br>
        <input id='d' type='text' onChange={(ev)=>dis (ev)} placeholder='Enter Student Rank' value={srank}></input>  <br></br>
        <button onClick={result}>Check Data</button>
        <button onClick={()=>navigate('/View')}>Go to View</button>

        <br></br>
        <br></br>

        {finres.map((item)=>
        <>

        <h1> Roll Number: {item.rno} </h1>
        <h1> Student Name: {item.sname} </h1> 
        <h1> Student Mark: {item.smark} </h1> 
        <h1> StudentRank: {item.srank}  </h1> 

        <hr color='purple'></hr>

        </>)}
    </div>
  )
}

export default DataInsert