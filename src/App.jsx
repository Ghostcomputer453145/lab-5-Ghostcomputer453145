import { useState, useEffect } from 'react'
import './App.css'
import CoinInfo from "./Components/CoinInfo"

const API_KEY = import.meta.env.VITE_APP_API_KEY

function App() {

  const [list, setList] = useState(null)

  useEffect(() => {

    const fetchAllCoinData = async () => {
      const response = await fetch(
        "https://min-api.cryptocompare.com/data/top/totaltoptiervol?limit=10&assetClass=ALL&tsym=usd&api_key=" + API_KEY
      )
      const json = await response.json()
      setList(json)
    }

    fetchAllCoinData().catch(console.error)

  }, [])

  return (
    <div className="whole-page">
      <h1>My Crypto List</h1>
      <ul>
        {list?.Data
          .map(data => data.CoinInfo)
          .filter(coinData =>
            coinData.Algorithm !== "N/A" &&
            coinData.ProofType !== "N/A"
          )
          .map(coinData => (
            <CoinInfo
              key={coinData.Name}
              image={coinData.ImageUrl}
              name={coinData.FullName}
              symbol={coinData.Name}
            />
          ))}
      </ul>
    </div>
  )
}

export default App