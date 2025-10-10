
import './App.css'
import Animal from './Animal'
import Exibicao from './Exibicao';
function App() {


  return (
    <div>
      <Animal icone='🦁' nome='leão' peso={190} emExtincao={false} />
      <Exibicao inicio={new Date("2025-10-11T08:00-03:00")}
        fim={new Date("2025-10-11T18:00-03:00")} cercado='icb'>
        <Animal icone='🦩' nome='flamingo' peso={12} emExtincao={false}></Animal>
        <Animal icone='🦜' nome='papagaio' peso={0.4} emExtincao={true}></Animal>
        <Animal icone='🦒' nome='girafa' peso={1200} emExtincao={false}></Animal></Exibicao>
    </div>
  );
}

export default App;