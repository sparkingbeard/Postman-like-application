function Environments() {
  return (
    <div className="bg-[#ffff] space-y-2">
      {/* top bar */}
      <div className="flex gap-2 px-3 py-2 ">
        <button className="hover:bg-[#EDEDED] px-1 py-0.5 text-3xl text-gray-400 ">
          +
        </button>
        <input  className='w-full searchBar border border-solid border-gray-200 hover:border-gray-500 px-2 py-1.5 text-[#6B6B7E] text-sm' type="text" placeholder=' 🔍 Search environments' />
      </div>
      <div className="globals border-b border-gray-200 flex items-center pl-10 text-sm hover:bg-[#EDEDED] py-2">
        Globals
      </div>
      {/* environments list */}
      <div className="environmentsList">
        
      </div>
    </div>
  );
}

export default Environments;
