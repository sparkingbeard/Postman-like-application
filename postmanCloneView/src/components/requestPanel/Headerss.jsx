import React, { useState } from 'react'

function Headerss({headers, onHeadersChange}) {

    const updateHeader = (index, field, value)=>{
        const newHeaders = [...headers];
        newHeaders [index] [field] = value;
        onHeadersChange(newHeaders);
    };

    const addHeader = ()=>{
        onHeadersChange([...headers, {key: "", value: ""}])
    };

    const removeHeader = (index)=>{
        const newHeaders = headers.filter((_, i) => i !== index); 
        onHeadersChange(newHeaders);
    };
  return (
    <div className='space-y-3'>
      <h3 className='semibold'>Headers</h3>
      {headers.map((header, index)=>(
        <div key={index} className='flex gap-2 items center'>
          <input
          type="text"
          value={header.key}
          onChange={(e)=> updateHeader(index, "key", e.target.value)}
          placeholder='Key'
          className='border p-2 rounded w-1/2'
          />
          <input
          type="text"
          value={header.value}
          onChange={(e)=> updateHeader(index, "value", e.target.value)}
          placeholder='Value'
          className='border p-2 rounded w-1/2'
          />
          
          <button onClick={()=>removeHeader(index)}
          className='px-2 py-2 border rounded'>
            🗑️
          </button>

        </div>
      ))}
      <button
      onClick={addHeader} 
      className="bg-black text-white px-3 py-2 rounded"
      > + Add Header</button>
    </div>
  )
}

export default Headerss