import React from "react";
import UserContext from "./Context";
import Child from "./Child";

function Parent() {
  const data = "Using Contect api implementation hello world";

  return (
    <UserContext.Provider value={data}>
      <h1>Parent Component</h1>
      <Child />
    </UserContext.Provider>
  );
}

export default Parent;