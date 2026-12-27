import Sync from './Sync';
import './App.css';

export default function App() {
  return <Sync
    app="Omnisend"
    about="Sends the contacts, products and orders your store already has. While Enable Integration is on, new changes are sent automatically."
    kinds={[
      { entity: 'contacts', label: 'Contacts', hint: 'Customer accounts, and whether they accept email marketing.' },
      { entity: 'products', label: 'Products', hint: 'With their variants, prices, stock status and images.' },
      {
        entity: 'orders',
        label: 'Orders',
        hint: 'With their items, totals, addresses, payment and fulfillment status. Sync contacts and products first.',
      },
    ]}
    // must match PAGE_SIZES in functions/lib/sync.ts; the Worker rejects other values
    pageSizes={[10, 100, 200, 500, 1000]}
    defaultPageSize={100}
  />;
}
