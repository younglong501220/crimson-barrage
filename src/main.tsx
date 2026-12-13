import './fixedRaf';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import './portraitHint'; // 直式遊戲：手機橫放時提示轉回直向

createRoot(document.getElementById('root')!).render(<App />);
