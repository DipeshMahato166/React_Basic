
// import Login from './component/login/Login';
// import Register from './component/register/Register';
import React from "react";
import Sample from "./component/Sample";
// import Form from "./component/login/Form";
import {BrowserRouter , Routes,Route} from "react-router-dom"
import Sample2 from "./component/Sample2";
import Sample3 from "./component/Sample3";

const App=()=>{
  // const FormType="login"
  return(
    <>
      {/* <Login /> */}
      {/* <Register /> */}
      {/* <Form type={FormType} /> */}
      {/* <Sample/> */}
      <BrowserRouter>
      <Routes>
        <Route path="/sample" element={<Sample/>}></Route>
        <Route path="/sample2" element={<Sample2/>}></Route>
        <Route path="/sample3" element={<Sample3/>}></Route>

      </Routes>
      </BrowserRouter>
    </ >
  );
}
export default App;