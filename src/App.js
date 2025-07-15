import './App.css';
import Key from './components/Key/Key';
import Row from './components/Row/Row';

function App() {
  return (
    <div className="App">
      <Row></Row>
      <Row></Row>
      <Row></Row>
      <Row></Row>
      <Row></Row>
      <Row></Row>
      <Key letter='q' ></Key>
    </div>
  );
}

export default App;
