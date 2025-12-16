import React, { useState } from 'react'

function Body({body, onBodyChange}) {
  const [bodyType, setBodyType] = useState("JSON");
  const [rawType, setRawType] = useState("none");
  return (
    <div className='space-y-3'>
      {/* bodytype buttons */}
      <div className="flex gap-4 text-sm mb-2">
        {["none", "raw"].map((item)=>(
          <button key={item} className={`px-2 py-1 rounded ${item === bodyType? "bg-gray-200 font-medium" : "text-gray-600"}`} onClick={()=> setBodyType(item)}>
            {item}
          </button>
        ))}
      </div>

      {/* if raw is selected then we will show this JSON/TEXT dropdown  */}
      {bodyType === "raw" && (
        <div className="flex items-center gap-2 mb-2">
           <span className="text-sm text-gray-600">Raw:</span>
           <select className="border px-2 py-1 rounded text-sm"
           value={rawType}
           onChange={(e)=> setRawType(e.target.value)}
           >
            <option value="JSON">JSON</option>
            <option value="TEXT">Text</option>
           </select>
        </div>
      )}

      {/* text area for raw(Json and text) */}
      {bodyType === "raw" && (
        <textarea value={body}
        onChange={(e)=> onBodyChange(e.target.value)}
        className='-full h-48 border p-2 rounded text-sm'
        placeholder={rawType === "JSON"?
          '\n "name": "Tushar Bisen"':
          'Enter Raw text'
        }
        ></textarea>
      )}
      
      {bodyType === "none" && (
        <p className="text-sm text-gray-500">Body is not required</p>
      )}
    </div>
  )
}

export default Body