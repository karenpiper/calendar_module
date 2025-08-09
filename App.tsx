import CalendarModule from './components/CalendarModule';

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 p-4 md:p-8">
      <div className="container mx-auto">
        <CalendarModule />
      </div>
    </div>
  );
}