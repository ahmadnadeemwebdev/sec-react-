import { useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import TextFoam from './components/TextFoam';
import Aleart from "./components/Aleart";
import About from "./components/About";


function App() {
  const [mode, setmode] = useState('light');
  const [alert, setAlert] = useState(null);

  const showAlert = (message, type) => {    
    setAlert({
      msg: message,
      type: type
    });

    // Auto-dismiss after 2 seconds
    setTimeout(() => {
      setAlert(null);
    }, 3000);
  };

  const toggleMode = () => {
    if (mode === 'light') {
      setmode('dark');
      document.body.style.backgroundColor = '#121212';
      showAlert("madam hera malik Mode", "success");
      document.title = 'madam hera malik'
    } else {
      setmode('light');
      document.body.style.backgroundColor = '#ffffff';
      showAlert("ouchhh ouchhh ouchhh", "success");
            document.title = 'oouchhh'
          

    }
  };

  return (
    <>
      <Navbar title="TEXTCORRECTOR" mode={mode} toggleMode={toggleMode} />
<Aleart alert={alert} />
      <div className="container">
        <TextFoam showAlert={showAlert} heading="Enter the text to analyze" mode={mode} />
     {/* <About/> */}
     
      </div>
    </>
  );
}

export default App;
