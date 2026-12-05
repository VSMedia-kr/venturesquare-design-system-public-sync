// Astryx 갤러리를 브라우저의 루트에 연결한다
import {createRoot} from 'react-dom/client';
import Page from './Page';
createRoot(document.getElementById('root')!).render(<Page />);
