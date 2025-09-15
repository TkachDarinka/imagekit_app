import './App.css'
import {Provider} from "react-redux";
import UploadImage from "./components/UploadImage.tsx";
import { store } from './app/store';

function App() {

    return (
        <Provider store={store}>
            <UploadImage />
        </Provider>
    )
}

export default App
