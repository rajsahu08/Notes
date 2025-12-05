import './App.css'
import Navbar from './components/Navbar'
import Modal from './components/Modal'
import { useState } from 'react'
function App() {

  const [modalState, setModalState] = useState(false);

  return (
    <>
      <Navbar setModalState={setModalState} />
      {modalState && <Modal setModalState={setModalState} />}

    </>
  )
}

export default App
