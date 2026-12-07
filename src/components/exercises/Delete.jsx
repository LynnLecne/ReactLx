import { useState } from "react";
import "./Delete.css";
export default function Delete() {
  const [estado, setEstado] = useState(false);

  function handleClick() {
    setEstado(!estado);
  }

  return (
    <div>
      {estado && (<div data-testid="alert" id="alert">
          <h2>Are you sure?</h2>
          <p>These changes can't be reverted!</p>
          <button onClick={handleClick}>Proceed</button>
        </div>
      )}
      <button onClick={handleClick}>Delete</button>
    </div>
  );
}
