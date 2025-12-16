import React, { useEffect, useState } from 'react'
import { Link, Save, ChevronDown, Link2 } from 'lucide-react'
import Button from '../../common/Button';
import axios from 'axios';
import Headerss from './Headerss';
import Body from './Body'
import ResponsePanel from '../ResponsePanel';


function RequestPanel() {
    const [showDropdown, setShowDropDown] = useState(false);
    const [showMethodDropdown, setShowMethodDropDown] = useState(false);
    const [method, setMethod] = useState("GET");
    const [url, setUrl] = useState("");
    const [loading, setLoading] = useState(false);
    const [response, setResponse] = useState(null);
    const [status, setStatus] = useState("");
    const [time, setTimetaken] = useState("");
    const [activeTab, setActiveTab] = useState("Headers");
    const [headers, setHeaders] = useState([{ key: "", value: "" }]);
    const [body, setBody] = useState("");

    const buildHeadersObject = () => {
        const validHeaders = headers.filter((h) => h.key.trim() !== "");
        return validHeaders.reduce((acc, h) => {
            acc[h.key] = h.value;
            return acc;
        }, {});
    };

    const requestMethods = ["GET", "POST", "PUT", "DELETE"];

    const handleDropDown = () => {
        setShowDropDown((prev) => !prev);
    }

    const handleSend = async () => {
        if (!url.trim()) {
            alert("Please enter URL");
            return;
        }
        const startTime = Date.now();
        try {
            const axiosHeaders = buildHeadersObject();
            setLoading(true);
            setResponse(null);
            setStatus("");
            setTimetaken("");

            const res = await axios({
                method,
                url,
                headers: axiosHeaders,
                data: body? JSON.parse(body): undefined
            });
            const endTime = Date.now();

            setStatus(`${res.status} ${res.statusText}`);
            setTimetaken(`${endTime - startTime} ms`);
            setResponse(res.data);
        } catch (error) {
            const endTime = Date.now();
            setTimetaken(`${endTime - startTime} ms`);

            if (error.response) {
                setStatus(`${error.response.status} ${error.response.statusText}`);
                setResponse(error.response.data);
            } else {
                setResponse({ message: error.message });
            }
        } finally {
            setLoading(false);
        }
    };
    return (
        <div className='h-full w-full'>
            <div className="top-div w-full h-12 bg-[#ffff] flex justify-between px-3 items-center">
                <div className="left flex gap-1 items-center">
                    <div className="logo">
                        <Link2 size={16} strokeWidth={1} />
                    </div>
                    <div className='text-sm'>Testing req /</div>
                    <div className='text-sm font-bold'>New Request</div>
                </div>
                <div className="right flex gap-2">

                    <div className='flex items-center'>
                        <Save size={16} strokeWidth={1} />
                        <button className='hover:bg-[#EDEDED] h-full px-1 py-0.5 text-sm'>Save</button>
                        <div className='line  bg-gray-200 h-8 w-[0.2px] mx-1 '></div>
                        <button onClick={handleDropDown} className='hover:bg-[#EDEDED] px-1 py-0.5 h-full'>  <svg
                            className={`w-4 h-4 transition-transform ${showDropdown ? "rotate-180" : "rotate-0"}`}
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                        </svg></button>
                    </div>
                    <div className='flex gap-2 items-center border border-gray-300 rounded hover:border-gray-600 px-2 py-1'>
                        <button className='text-sm border border-white hover:border-gray-600 rounded px-1 py-0.5'>Share</button>
                        <div className="line bg-gray-400 h-5 w-[0.2px]"></div>
                        <button className='text-sm px-1 py-0.5 border-white hover:border-gray-600 rounded'><Link size={16} /></button>
                    </div>

                </div>
            </div>
            {/* request-response panel */}
            <div className="w-full h-15 bg-[#ffff] px-3 flex justify-between items-center gap-2 py-2">
                <div className=' w-[96%] flex h-full'>
                    {/* method dropdown */}
                    <div className='flex border border-black rounded-l items-center px-2 w-28 justify-between relative'>
                        <button onClick={() => setShowMethodDropDown(!showMethodDropdown)} className='capitalize h-full text-sm flex justify-between w-full items-center'>
                            {method}
                            <ChevronDown size={14} />
                        </button>
                        {showMethodDropdown && (
                            <div className='absolute bg-white border rounded shadow-md z-50 text-sm w-28'>
                                {requestMethods.map((m) => (
                                    <button key={m}
                                        className='w-full text-left px-3 py-1 hover:bg-gray-100'
                                        onClick={() => {
                                            setMethod(m)
                                            setShowMethodDropDown(false);
                                        }}>
                                        {m}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>


                    {/* url input */}
                    <div className='w-full border border-black rounded-r flex items-center '>
                        <input
                            type="text"
                            placeholder='Enter URL or paste text'
                            className='placeholder:text-sm placeholder-gray-500 w-full h-full px-2 py-1.5 focus:outline-none focus:ring-1 focus:ring-blue-500'
                            value={url}
                            onChange={(e) => setUrl(e.target.value)}
                        />
                    </div>
                </div>

                {/* send button */}
                <Button text={'Send'} size={'lg'} color={'blue'} onClick={handleSend} />
            </div>

            {/* panels */}
            <div className="paneGroup h-ful flex flex-col">
                {/* tabs */}
                <div className=" px-3 py-2 flex gap-5 text-gray-600 text-sm ">
                    <button onClick={() => setActiveTab("Headers")}>Headers</button>
                    <button onClick={() => setActiveTab("Body")}>Body</button>
                </div>
                {/* editor section */}
                <div className="flex-1 border-b p-3 ">
                    {activeTab === "Headers" ? (
                        <Headerss headers={headers} onHeadersChange={setHeaders} />
                    ) : (
                        <Body body={body} onBodyChange={setBody}/>
                    )}
                </div>
                {/* response section */}
                <div className="flex-1 p-3">
                    <div className='flex gap-4 border-b pb-2 mb-2 justify-start bg-[url(https://postman.com/_aether-assets/illustrations/light/illustration-hit-send.svg)] bg-no-repeat bg-auto bg-bottom'>
                        <ResponsePanel
                            status={status}
                            time={time}
                            response={response}
                            loading={loading}
                        />
                    </div>
                </div>

            </div>
        </div>
    )
}

export default RequestPanel