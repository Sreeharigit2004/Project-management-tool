import React, { useState } from 'react'

export const Protected = () => {
    const [data,setData]=useState(null)
    const fetchData=async()=>{
        try{
            const res=await axios.get('http://localhost:3000/protected/data',{
                headers:{Authorization:`Bearer ${token}`}
            })
            setData(res.data)
        }catch(err){
            setData({error:err.response?.data?.error || 'error fetching data'})
        }
    }
  return (
    <div>
        <button onClick={fetchData}>get protected data</button>
      <pre>{JSON.stringify(data,null,2)}</pre>
    </div>
  )
}
