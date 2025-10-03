import { useState } from "react";
import AllCards from "./components/AllCards";
import data from "./utilis/data";

function App() {
  const [val, setVal] = useState("");
  const [filterData, setFilterData] = useState(data);
  function filterHandler() {
    let res = data.filter((item) =>
      item.title.toLowerCase().includes(val.toLowerCase())
    );
    setFilterData(res);
  }
  return (
    <div className="bg-gray-300 text-center min-h-screen max-w-[100vw] overflow-x-hidden flex flex-col items-center">
      <h1 className="text-3xl pt-4 md:text-5xl font-medium">
        Just here for shopping vibes
      </h1>
      <div className="mt-5">
        <input
          className="p-2 md:pr-[90px] md:pl-[20px] rounded-tl-3xl rounded-bl-3xl focus:outline-none"
          type="text"
          placeholder="Kya Chahiye ?......"
          onChange={(e) => setVal(e.target.value)}
        />
        <button
          className="p-2 md:px-7 bg-green-400 rounded-tr-3xl rounded-br-3xl"
          onClick={filterHandler}
        >
          Search
        </button>
      </div>
      {filterData.length <= 0 ? (
        <h1 className="text-5xl mt-32">No Item</h1>
      ) : (
        <AllCards data={filterData} />
      )}
    </div>
  );
}

export default App;
