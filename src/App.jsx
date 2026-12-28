// import Myscence3D from "@/components/Myscence3D";
// import "./App.css";
// import Navbar from "@/components/Navbar";
// import Textform from "@/components/Textform";
// import About from '@/components/About'

import React, { useState } from "react";
import LoadingBar from "react-top-loading-bar"; // 1. Import kiya
import News from "./components/News";
import NewsBar from "./components/NewsBar";



// import  { useState } from "react";

// import Hhero from "@/components/Hhero";
// import Hhome from "./components/Hhome";
// import Halert from "@/components/Halert";
// import Habout from "./components/Habout";
import{
  BrowserRouter as Router,
   Routes,
  Route,
  Link
}from "react-router-dom";

 function App() {
  // 2. Progress state banayi (0 se 100 tak line chalane ke liye)
  const [progress, setProgress] = useState(0);
 


  // const [mode, setMode] = useState(`light`); //whether dark mode is enable or not

  // const toogleMode = () => {
  //   if (mode === "light") {
  //     setMode("dark");
  //     document.body.style.backgroundColor = "#750ab8";
  //   } else {
  //     setMode("light");
  //     document.body.style.backgroundColor = "white";
  //   }
  // };

//  const[mode, setMode]= useState(`light`);
//    // 1. Yeh function aapke code me missing tha, isko yahan add karein:
//   const toogleMode = () => {
//     if (mode === 'light') {
//       setMode('dark');
//       // Agar daisyUI use kar rahe hain to body par theme attribute set karne ke liye:
//       document.querySelector('html').setAttribute('data-theme', 'dark');
//       document.title='My theme - Dark Mode';
//     } else {
//       setMode('light');
//       document.querySelector('html').setAttribute('data-theme', 'light');
//       document.title='My theme - light Mode';
//     }
//   };

//   const changeTheme = (newTheme) => {
//   document.documentElement.setAttribute("data-theme", newTheme);
// };
  return (
    <>
    {/* component bnya hn ... */}
 <LoadingBar
        color="blue" 
        height={3}      
        progress={progress} //is line ko hamari state se jod deta hai. 
        // Jaise hi progress badhega, line aage chalegi
   />
     {/* <Router>

      <Hhero mode={mode} toogleMode={toogleMode} changeTheme={changeTheme} />
      <Halert alert="You Have an error!" />  */}

      {/* ya hr page pr show ho isliye bahir */}
     {/* <Routes> */}
          {/* Jab URL '/' (main page) ho, to sirf Home dikhao */}
          {/* <Route path="/" element={<Hhome />} /> */}
          
          {/* Jab URL '/about' ho, to sirf About dikhao */}
          {/* <Route path="/about" element={
            <div className="flex justify-center items-center">
              <Habout />
            </div>
          } />
        </Routes>
</Router> */}



{/* news wli ka  */}
 <Router>
<NewsBar/>
 <Routes>
<Route path="/" element={<News key="news" setProgress={setProgress}  country="us" type="Science" />} />
<Route path="/Business" element={<News key="business" setProgress={setProgress}  country="us" type="Business" />}/>
<Route path="/Technology" element={<News key="technology" setProgress={setProgress}  country="us" type="Technology" />} />
<Route path="/Sports" element={<News key="sports" setProgress={setProgress}  country="us" type="Sports" />} />
<Route path="/Science" element={<News key="science" setProgress={setProgress}  country="us" type="Science" />} />
<Route path="/General" element={<News key="General" setProgress={setProgress}  country="us" type="General" />} />
<Route path="/Entertainment" element={<News key="entertainment" setProgress={setProgress}  country="us" type="Entertainment" />} />
</Routes>
</Router>









            
      {/* ya props ky component hn jo pass ko rhy hn */}
      {/* <Navbar
        title="TextUtils"
        aboutText="About TextUtils"
        mode={mode}
        toogleMode={toogleMode}
      />

      <div className="container ">
        <Textform heading="Enter text here!" mode={mode} />
      </div> */} 

      {/* <div className="container ">
  <About />
</div> */}


    </>
  );
}




export default App;
