import Card from "./Component/Card";
import './App.css';

function App() {

  return (
    <div>
      <div className="container">
        <Card className="box" name="OUSL" para="Welcome to React" img="https://reginfo.ou.ac.lk/img/main.jpg" />
        <Card className="box" name="SLIIT" para="Welcome to Cyber Security" img="https://island.lk/wp-content/uploads/2023/09/SLIIT.jpg"/>
      </div>
    </div>
  )
}

export default App;
