import { useState, useEffect } from 'react'
import './App.css'
import './background-icons.css'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'

function App() {
  // Calculate seconds since June 14, 1946
  const calculateSecondsSince1946 = () => {
    const jun141946 = new Date('1946-06-14T00:00:00Z').getTime();
    const now = new Date().getTime();
    return Math.floor((now - jun141946) / 1000);
  };
  
  const [count, setCount] = useState(calculateSecondsSince1946())
  const [icons, setIcons] = useState([])
  
  // Update the counter every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCount(calculateSecondsSince1946());
    }, 1000);
    
    // Clean up the interval on component unmount
    return () => clearInterval(timer);
  }, []);
  
  // Generate background icons from donor list icons
  useEffect(() => {
    const iconClasses = [
      'fa-brands fa-x-twitter', 'fa-solid fa-user-tie', 'fa-solid fa-hospital',
      'fa-solid fa-dumbbell', 'fa-solid fa-building', 'fa-solid fa-rocket',
      'fa-solid fa-hand-holding-heart', 'fa-solid fa-box', 'fa-solid fa-landmark',
      'fa-solid fa-box-open', 'fa-solid fa-industry', 'fa-solid fa-smoking',
      'fa-solid fa-recycle', 'fa-solid fa-chart-line', 'fa-solid fa-money-bill-trend-up',
      'fa-solid fa-oil-well', 'fa-solid fa-exchange', 'fa-solid fa-handshake',
      'fa-solid fa-burger', 'fa-solid fa-hammer', 'fa-solid fa-football',
      'fa-brands fa-bitcoin', 'fa-solid fa-phone', 'fa-solid fa-gas-pump',
      'fa-solid fa-chart-simple', 'fa-brands fa-amazon', 'fa-brands fa-facebook',
      'fa-brands fa-uber', 'fa-solid fa-plane', 'fa-solid fa-microchip',
      'fa-solid fa-pills', 'fa-solid fa-tv', 'fa-solid fa-temperature-low',
      'fa-solid fa-calculator', 'fa-solid fa-plug', 'fa-solid fa-solar-panel',
      'fa-solid fa-tower-cell', 'fa-solid fa-building-lock', 'fa-brands fa-paypal',
      'fa-solid fa-atom', 'fa-solid fa-bottle-water', 'fa-solid fa-glass-water',
      'fa-solid fa-seedling', 'fa-solid fa-flask', 'fa-solid fa-heart-pulse',
      'fa-solid fa-wind', 'fa-solid fa-cart-shopping', 'fa-brands fa-airbnb',
      'fa-solid fa-shield-halved', 'fa-solid fa-scale-balanced'
    ]
    
    const backgroundIcons = []
    
    // Create 100 random icons
    for (let i = 0; i < 100; i++) {
      const randomIcon = iconClasses[Math.floor(Math.random() * iconClasses.length)]
      const size = Math.floor(Math.random() * 50) + 20 + 'px' // 20-70px
      const top = Math.random() * 100 + '%'
      const left = Math.random() * 100 + '%'
      const rotation = Math.random() * 360 + 'deg'
      const duration = Math.floor(Math.random() * 20) + 10 + 's' // 10-30s
      const translateX = (Math.random() * 40 - 20) + 'px' // -20px to 20px
      const translateY = (Math.random() * 40 - 20) + 'px' // -20px to 20px
      
      backgroundIcons.push({
        id: i,
        iconClass: randomIcon,
        style: {
          top,
          left,
          '--size': size,
          '--rotation': rotation,
          '--duration': duration,
          '--translate-x': translateX,
          '--translate-y': translateY
        }
      })
    }
    
    setIcons(backgroundIcons)
  }, [])

  return (
    <>
      <div className="background-icons">
        {icons.map(icon => (
          <i 
            key={icon.id} 
            className={`icon-element ${icon.iconClass}`} 
            style={icon.style}
          ></i>
        ))}
      </div>
      <h1 className="main-title">Release the Epstien Files!!!!</h1>
      <div className="donor-list">
        <h2>Top Trump Donors</h2>
        <div className="donors-container">
          <ul>
            <li><i className="fa-brands fa-x-twitter"></i> Elon Musk: $290 million</li>
            <li><i className="fa-solid fa-user-tie"></i> Timothy Mellon: $150 million</li>
            <li><i className="fa-solid fa-hospital"></i> Adelson Clinic for Drug Abuse Treatment & Research: $106 million</li>
            <li><i className="fa-solid fa-dumbbell"></i> Linda McMahon of WWE: $16 million</li>
            <li><i className="fa-solid fa-building"></i> Hendricks Holding Co: $15 million</li>
            <li><i className="fa-solid fa-rocket"></i> Bigelow Aerospace: $14.1 million</li>
            <li><i className="fa-solid fa-hand-holding-heart"></i> Laura & Issac Perlmutter Foundation: 12.4 million</li>
            <li><i className="fa-solid fa-box"></i> ABC Supply: $11 million</li>
            <li><i className="fa-solid fa-landmark"></i> Cantor Fitzgerald: $11 million</li>
            <li><i className="fa-solid fa-box-open"></i> Uline: $10 million</li>
            <li><i className="fa-solid fa-industry"></i> Pratt Industries: $10 million</li>
            <li><i className="fa-solid fa-smoking"></i> British American Tobacco: $10 million</li>
            <li><i className="fa-solid fa-recycle"></i> Southern Waste Systems: $9 million</li>
            <li><i className="fa-solid fa-chart-line"></i> Elliott Management: $7 million</li>
            <li><i className="fa-solid fa-money-bill-trend-up"></i> Andreessen Horowitz: $7 million</li>
            <li><i className="fa-solid fa-building"></i> Viotl Inc: $6 million</li>
            <li><i className="fa-solid fa-oil-well"></i> Timothy Dunn of CrownQuest: $5 million</li>
            <li><i className="fa-solid fa-exchange"></i> Jeff Sprecher of Intercontinental Exchange and Kelly Loeffler: $4.9 million</li>
            <li><i className="fa-solid fa-handshake"></i> Phil Ruffin, a business partner of Trump's: $3.3 million</li>
            <li><i className="fa-solid fa-burger"></i> Jimmy John Liautaud of Jimmy John's: $3.1 million</li>
            <li><i className="fa-solid fa-user-tie"></i> Geoffrey Palmer: $3 million</li>
            <li><i className="fa-solid fa-hammer"></i> Bernard Marcus, former CEO of Home Depot: $2.7 million</li>
            <li><i className="fa-solid fa-football"></i> Robert Johnson, owner of New York Jets: $2.7 million</li>
            <li><i className="fa-brands fa-bitcoin"></i> Winklevoss twins: $2.6 million</li>
            <li><i className="fa-solid fa-phone"></i> Kenny Troutt of Excel Communications: $2.2 million</li>
            <li><i className="fa-solid fa-oil-well"></i> George Bishop of GeoSouthern Energy: $2 million</li>
            <li><i className="fa-solid fa-money-bill"></i> J. Joe Ricketts of TD Ameritrade: $2 million</li>
            <li><i className="fa-solid fa-gas-pump"></i> Chevron: $2 million</li>
            <li><i className="fa-solid fa-chart-simple"></i> Robinhood Markets: $2 million</li>
            <li><i className="fa-solid fa-landmark"></i> Andrew Beal of Beal Bank: $1.8 million</li>
            <li><i className="fa-solid fa-industry"></i> Don Ahern of Xtreme Manufacturing: $1.1 million</li>
            <li><i className="fa-solid fa-car"></i> Roger Penske of Penske Corporation: $1.1 million</li>
            <li><i className="fa-solid fa-dice"></i> Steve Wynn: $1.1 million</li>
            <li><i className="fa-solid fa-building"></i> Richard Kurtz of The Kamson Corporation: $1.1 million</li>
            <li><i className="fa-solid fa-money-bill-trend-up"></i> Antonio Gracias of Valor Equity Partners: $1 million</li>
            <li><i className="fa-solid fa-money-bill-trend-up"></i> Douglas Leone of Sequoia Capital: $1 million</li>
            <li><i className="fa-solid fa-robot"></i> OpenAI: $1 million</li>
            <li><i className="fa-solid fa-gas-pump"></i> ExxonMobil: $1 million</li>
            <li><i className="fa-brands fa-amazon"></i> Amazon: $1 million</li>
            <li><i className="fa-brands fa-facebook"></i> Meta: $1 million</li>
            <li><i className="fa-brands fa-uber"></i> Uber: $1 million</li>
            <li><i className="fa-solid fa-plane"></i> Boeing: $1 million</li>
            <li><i className="fa-solid fa-microchip"></i> Qualcomm: $1 million</li>
            <li><i className="fa-brands fa-bitcoin"></i> Coinbase: $1 million</li>
            <li><i className="fa-brands fa-bitcoin"></i> Kraken: $1 million</li>
            <li><i className="fa-brands fa-bitcoin"></i> Galaxy Digital Holdings: $1 million</li>
            <li><i className="fa-brands fa-bitcoin"></i> Crypto.com: $1 million</li>
            <li><i className="fa-brands fa-bitcoin"></i> Paradigm Operations: $1 million</li>
            <li><i className="fa-solid fa-landmark"></i> Goldman Sachs: $1 million</li>
            <li><i className="fa-solid fa-smoking"></i> Altria: $1 million</li>
            <li><i className="fa-solid fa-pills"></i> Pharmaceutical Research and Manufacturers of America: $1 million</li>
            <li><i className="fa-solid fa-pills"></i> Bayer: $1 million</li>
            <li><i className="fa-solid fa-pills"></i> Johnson & Johnson: $1 million</li>
            <li><i className="fa-solid fa-industry"></i> National Association of Manufacturers: $1 million</li>
            <li><i className="fa-solid fa-phone"></i> AT&T: $1 million</li>
            <li><i className="fa-solid fa-tv"></i> Comcast: $1 million</li>
            <li><i className="fa-solid fa-phone"></i> Verizon: $1 million</li>
            <li><i className="fa-solid fa-temperature-low"></i> Carrier: $1 million</li>
            <li><i className="fa-solid fa-calculator"></i> Intuit: $1 million</li>
            <li><i className="fa-solid fa-box"></i> Coupang: $1 million</li>
            <li><i className="fa-solid fa-plug"></i> GE Vernova: $500,000</li>
            <li><i className="fa-solid fa-solar-panel"></i> QCells: $500,000</li>
            <li><i className="fa-solid fa-tower-cell"></i> Ericsson: $500,000</li>
            <li><i className="fa-solid fa-building-lock"></i> CoreCivic: $500,000</li>
            <li><i className="fa-solid fa-building-lock"></i> GEO Group: $500,000</li>
            <li><i className="fa-solid fa-pills"></i> Abbott Laboratories: $500,000</li>
            <li><i className="fa-brands fa-paypal"></i> PayPal: $250,000</li>
            <li><i className="fa-solid fa-hospital"></i> HCA Healthcare: $250,000</li>
            <li><i className="fa-solid fa-atom"></i> Oklo Inc: $250,000</li>
            <li><i className="fa-solid fa-bottle-water"></i> Coca-Cola: $250,000</li>
            <li><i className="fa-solid fa-glass-water"></i> American Beverage Association: $250,000</li>
            <li><i className="fa-solid fa-seedling"></i> Syngenta: $250,000</li>
            <li><i className="fa-solid fa-flask"></i> International Flavors & Fragrances: $250,000</li>
            <li><i className="fa-solid fa-heart-pulse"></i> Elevance Health: $150,000</li>
            <li><i className="fa-solid fa-wind"></i> American Clean Power Association: $100,000</li>
            <li><i className="fa-solid fa-cart-shopping"></i> Instacart: $100,000</li>
            <li><i className="fa-brands fa-airbnb"></i> Airbnb: $100,000</li>
            <li><i className="fa-solid fa-shield-halved"></i> Socure: $100,000</li>
            <li><i className="fa-solid fa-scale-balanced"></i> Barnes & Thornburg LLP: $100,000</li>
          </ul>
        </div>
      </div>
      <h1>Signed the People of the World</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <h3>
          If this is a biden conspiracy theory, then release the epstien files and prove it.
        </h3>
      </div>
      <p className="read-the-docs">
        Please can someone arrest the Pedo in Chief?
      </p>
    </>
  )
}

export default App
