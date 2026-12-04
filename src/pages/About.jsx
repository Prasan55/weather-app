const stack = [
  ['React', 'Builds reusable interface components and manages page state.'],
  ['React Router', 'Provides client-side navigation between the three application pages.'],
  ['Axios', 'Sends asynchronous HTTP requests to the weather service.'],
  ['Open-Meteo API', 'Supplies current temperature, humidity, apparent temperature, wind speed, and weather codes.'],
  ['Local Storage', 'Remembers the selected light or dark theme between visits.'],
  ['Vite', 'Provides the development server and production build process.']
];
export default function About() {
  return <section className="content-page"><p className="eyebrow">ABOUT THE PROJECT</p><h1>A simple view of changing weather.</h1>
    <p className="lead">SkyCast is a responsive, client-side weather application created to demonstrate React routing, API integration, and browser-based preference persistence.</p>
    <div className="stack-grid">{stack.map(([name, description]) => <article className="stack-card" key={name}><h2>{name}</h2><p>{description}</p></article>)}</div>
    <div className="info-panel"><h2>How the weather data works</h2><p>The homepage sends a request to the Open-Meteo forecast endpoint using the selected city's coordinates. The response is used to display current weather conditions. Changing the city triggers a new request, while the theme preference is saved in the browser's local storage.</p></div>
  </section>;
}
