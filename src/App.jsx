import { useState } from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import PersonList from './persons/personList';
function App() {
  const [refresh, setRefresh] = useState(false);

  return (
    <div className="d-flex justify-content-center ">
      <div className='w-100' >
        <h2 className="mb-4">Prueba de personas</h2>
      <PersonList key={refresh} />
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
      </div>
      
    </div>
  );
}

export default App;
