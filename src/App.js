import Typing from './Typing';
import Counter from './Counter';
import Details from './Details';

function App() {
  return (
    <div className="max-w-3xl mx-auto mt-8 bg-white shadow-lg rounded-lg p-6 space-y-6">
      <Typing />
      <Counter />
      <Details
        Name1="Aqeel"
        Age1={25}
        Interest1="Cricket"
        Name2="Hafsa"
        Age2={22}
        Interest2="Tailoring"
        Name3="Bishari"
        Age3="9 Months"
        Interest3="Toys"
        Name4="Bisharath"
        Age4={5}
        Interest4="Phone"
      />
    </div>
  );
}

export default App;
