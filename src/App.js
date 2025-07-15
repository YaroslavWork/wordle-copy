import './App.css';
import Keyboard from './components/Keyboard/Keyboard';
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
      <Keyboard></Keyboard>
    </div>
  );
}

export default App;
