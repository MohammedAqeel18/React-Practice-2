import React, { useState } from "react";

function Details(props) {
  const [details, Setdetails] = useState(false);

  return (
    <div className="p-4">
      <button
        onClick={() => Setdetails(!details)}
        className="bg-gray-700 text-white px-4 py-2 rounded hover:bg-gray-800 mb-4 transition"
      >
        {details ? "Hide User Details" : "View User Details"}
      </button>

      {details && (
        <div className="space-y-4 mt-4">
          <h2 className="text-xl font-bold">
            Name: {props.Name1} <span className="ml-2 font-medium">Age: {props.Age1}</span> <span className="ml-2">Interest: {props.Interest1}</span>
          </h2>
          <h2 className="text-xl font-bold">
            Name: {props.Name2} <span className="ml-2 font-medium">Age: {props.Age2}</span> <span className="ml-2">Interest: {props.Interest2}</span>
          </h2>
          <h2 className="text-xl font-bold">
            Name: {props.Name3} <span className="ml-2 font-medium">Age: {props.Age3}</span> <span className="ml-2">Interest: {props.Interest3}</span>
          </h2>
          <h2 className="text-xl font-bold">
            Name: {props.Name4} <span className="ml-2 font-medium">Age: {props.Age4}</span> <span className="ml-2">Interest: {props.Interest4}</span>
          </h2>
        </div>
      )}
    </div>
  );
}

export default Details;
