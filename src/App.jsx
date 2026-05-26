import { Route, Routes } from 'react-router-dom';
import ClientRoutes from './routes/Client.route';

const App = () => {
  return (
    <Routes>
      {ClientRoutes?.map((r, idx) => {
        return <Route key={idx} path={r.path} element={r.element} />;
      })}
    </Routes>
  );
};

export default App;
