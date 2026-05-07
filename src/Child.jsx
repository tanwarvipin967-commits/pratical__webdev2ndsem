import React, { useContext } from "react";
import UserContext from "./Context";

function Child() {
  const data = useContext(UserContext);

  return (
    <div>
      <h2>Child Component</h2>
      <p>{data}</p>
    </div>
  );
}

export default Child;