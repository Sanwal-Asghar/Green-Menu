import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import context from './context/UserContext.jsx'
import UserContext from './context/UserContext.jsx'
import { Provider } from 'react-redux';
import { store } from './redux/store.js'; // Apne store ka sahi path check kar lein (jaise aapki file store.js hai)


createRoot(document.getElementById('root')).render(
     <Provider store={store}>
    <UserContext>
       <App />  
    </UserContext> 
     </Provider>
)
 