import { useState, useEffect } from 'react'
import { Routes, Route } from "react-router-dom"
import SideNav from "./Components/SideNav"
import './App.css'
import CoinInfo from "./Components/CoinInfo"

const API_KEY = import.meta.env.VITE_APP_API_KEY

function App() {

  const [list, setList] = useState(null)
  const [filteredResults, setFilteredResults] = useState([])
  const [searchInput, setSearchInput] = useState("")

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

  const searchItems = (searchValue) => {

    setSearchInput(searchValue)

    if (searchValue !== "" && list) {

      const filteredData = list.Data.filter((item) =>
        Object.values(item.CoinInfo)
          .join("")
          .toLowerCase()
          .includes(searchValue.toLowerCase())
      )

      setFilteredResults(filteredData)

    } else if (list) {
      setFilteredResults(list.Data)
    }

  }

  return (
    <div>

      <SideNav />

      <div style={{ marginLeft: "220px" }}>

        <Routes>

          <Route path="/" element={

            <div className="whole-page">

              <h1>My Crypto List</h1>
              <p><strong>Name:</strong> Yumin Jang</p>
              <p><strong>Z Number:</strong> Z23655899</p>

              <input
                type="text"
                placeholder="Search..."
                onChange={(e) => searchItems(e.target.value)}
              />

              <ul>

                {searchInput.length > 0
                  ? filteredResults.map((coin) => {

                      const coinData = coin.CoinInfo

                      if (
                        coinData.Algorithm !== "N/A" &&
                        coinData.ProofType !== "N/A"
                      ) {
                        return (
                          <CoinInfo
                            key={coinData.Name}
                            image={coinData.ImageUrl}
                            name={coinData.FullName}
                            symbol={coinData.Name}
                          />
                        )
                      }

                      return null
                    })

                  : list?.Data
                      .map((data) => data.CoinInfo)
                      .filter(
                        (coinData) =>
                          coinData.Algorithm !== "N/A" &&
                          coinData.ProofType !== "N/A"
                      )
                      .map((coinData) => (
                        <CoinInfo
                          key={coinData.Name}
                          image={coinData.ImageUrl}
                          name={coinData.FullName}
                          symbol={coinData.Name}
                        />
                      ))
                }

              </ul>

            </div>

          }/>

          <Route
            path="/market"
            element={<h1 style={{ color: "white" }}>Market Page</h1>}
          />

          <Route
            path="/news"
            element={<h1 style={{ color: "white" }}>News Page</h1>}
          />

          <Route
            path="/portfolio"
            element={<h1 style={{ color: "white" }}>Portfolio Page</h1>}
          />

        </Routes>

      </div>

    </div>
  )
}

export default App