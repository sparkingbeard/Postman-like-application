import React from 'react'

function ResponsePanel({status, time, response, loading}) {
  return (
    <div className='h-full w-full flex flex-col text-sm'>
        {/* top bar */}
        <div className='flex items-center gap-4 border-b pb-2 mb-2'>
            <span className='font-medium'>Response</span>
        </div>
        {/* response info */}
        <div className="flex gap-4 mb-3 text-gray-600 text-xs">
            {status&& <span className='font-semibold'>Status: <span className='text-green-600'>{status}</span></span>}
            {time&& <span className='font-semibold'>Time: <span className='text-blue-600'>{time}</span></span>}
        </div>
        {/* response body */}
        <div className='className="flex-1 overflow-auto bg-gray-50 border rounded p-3 text-xs whitespace-pre-wrap"'>
            {loading ? (
                <span>Loading...</span>
            ): response? (
                <pre>{JSON.stringify(response, null, 2)}</pre>
            ):(
                <span>No Response yet. Hit send.</span>
            )}

        </div>

    </div>
  )
}

export default ResponsePanel