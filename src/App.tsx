
import './App.css'
import Animal from './Animal'

function App() {


  return (
    <div>
      <Animal icone='🦁' nome='leão' peso={190} emExtincao={false} />
      <Animal icone='🦩' nome='flamingo' peso={12} emExtincao={false}></Animal>
      <Animal icone='🦜' nome='papagaio' peso={0.4} emExtincao={true}></Animal>
      <Animal icone='🦒' nome='girafa' peso={1200} emExtincao={false}></Animal>
    </div>
  );
}

export default App;
