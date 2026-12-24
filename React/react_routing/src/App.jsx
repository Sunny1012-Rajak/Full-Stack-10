
import Home from './components/Home'; 
import Header from './components/Header';
import Login from './pages/Login';
import Register from './pages/Register';
 
import { BrowserRouter, Routes, Route } from "react-router-dom";

const App = () => {
    return (
        <>
       
            <BrowserRouter>
                <Header />
                <Routes>
                    <Route path='/' element={<Home />}/>
                    <Route path='/Register' element={<Register />}/>
                    <Route path='/Login' element={<Login /> }/>
                 </Routes >
                  
            </BrowserRouter>
        </>
    )
}

export default App;