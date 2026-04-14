import { Routes, Route } from 'react-router-dom';
import Layout from '../components/Layout';
import EventList from '../components/EventList';
import EventDetail from '../components/EventDetail';
import NotFound from '../components/NotFound';

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<EventList />} />
        <Route path="evento/:id" element={<EventDetail />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default AppRoutes;
