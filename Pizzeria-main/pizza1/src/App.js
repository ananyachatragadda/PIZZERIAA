import Footer from './components/Footer';
import Header from './components/Header';
import { Outlet } from 'react-router-dom';
import {Provider} from 'react-redux';
import appStore from './reduxStore/appStore';

function App() {
  return (
    <Provider store={appStore}>
      <div className="App">
        <div>
          <Header/>
          <Outlet/>
          <Footer/>
        </div> 
      </div>
    </Provider>
  );
}

export default App;

