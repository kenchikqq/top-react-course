import { MyContext } from '../208-SupremeHooksContext/MyContext.js';
import Parent from './Parent';

export default function App() {
  return (
    <MyContext.Provider value={42}>
      <Parent />
    </MyContext.Provider>
  );
}
