import InitialSync from './InitialSync';
import './App.css';

export default function App() {
  return <main>
    <h1>Omnisend initial sync</h1>
    <p>New changes sync automatically once Enable Integration is on. Keep this page open until each sync completes.</p>
    <InitialSync />
  </main>;
}
