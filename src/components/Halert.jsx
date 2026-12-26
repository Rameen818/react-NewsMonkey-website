import { useState, useEffect } from "react";

function Halert(props) {
  // 1. State jo alert ka dikhna handle karegi
  const [showAlert, setShowAlert] = useState(true);

  // 2. Yeh useEffect 3 seconds baad alert ko hide kar dega
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowAlert(false);
    }, 2000); // 3000 milliseconds = 3 seconds

    // Cleanup function taake memory leak na ho
    return () => clearTimeout(timer);
  }, []);

  // // 3. Agar showAlert false hai to kuch render nahi hoga
  // if (!showAlert) return null;

  return (
    
    <div className="h-12.5 ">
     
      {/* DaisyUI ka alert box */}
         {/* 💡 Yahan humne check lagayi hai: Agar showAlert true hoga tabhi alert box dikhega */}
      {showAlert && (
      <div className="alert alert-outline alert-error flex justify-between items-center transition-all duration-300 ">
        <div>
          <span className="text-sm font-medium text-red-400">
            {props.alert}
          </span>
        </div>
        <div>
          {/* Manually cut karne ka button */}
          <button
            className="btn btn-sm btn-circle btn-ghost text-red-500 text-lg"
            onClick={() => setShowAlert(false)}
            aria-label="Close Alert"
          >
            ✕
          </button>
        </div>
      </div>
      )}
    </div>
  );
}

export default Halert;
