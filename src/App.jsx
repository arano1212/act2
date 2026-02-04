import { Cuadrodata } from './data/Cuadrodata.js';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-gray-100 to-gray-200 flex flex-col items-center p-8">
      <h1 className="text-3xl font-bold text-blue-700 mb-8">
        Act2_González_Arano - Cuadro Comparativo
      </h1>
<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
  {Cuadrodata.map((item, index) => (
    <div key={index} className="bg-white shadow-md rounded-lg p-6 hover:shadow-xl transition">
      <h2 className="text-lg font-bold text-blue-700">{item.periodo}</h2>
      <p className="mt-2"><strong>Función:</strong> {item.funcion}</p>
      <p><strong>Ventaja:</strong> {item.ventaja}</p>
      <p className="text-gray-600 italic mt-2">{item.analisis}</p>
    </div>
  ))}
</div>

    </div>

  );
}

export default App;