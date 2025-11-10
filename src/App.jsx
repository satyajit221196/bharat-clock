import "./App.css";
import ClockHeading from "./components/ClockHeading";
import ClockSlowgan from "./components/ClockSlowgan";
import CurrentTime from "./components/CurrentTime";
import "bootstrap/dist/css/bootstrap.min.css";
function App() {
  return (
    <center>
      <ClockHeading />
      <ClockSlowgan />
      <CurrentTime />
    </center>
  );
}

export default App;
