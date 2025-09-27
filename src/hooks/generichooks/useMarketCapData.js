"use client";
import { useState, useEffect, useRef } from "react";
import {
  getTopLosers,
  getTopGainers,
  getStatics,
  getAllCryptos,
  getTrendingCryptos
} from "../../services/generic.service";

export default function useMarketcapData() {
  const [marketData, setMarketData] = useState({
    losers: [],
    gainers: [],
    stats: [],
    All_Cryptos: [],
  });

  const [trending, setTrending] = useState([]); // 🔹 separate trending state
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [trendingLoading, setTrendingLoading] = useState(false);

  const didRun = useRef(false);

  useEffect(() => {
    if (didRun.current) return;
    didRun.current = true;

    const fetchAllData = async () => {
      try {
        setLoading(true);
        const [losers, gainers, stats, All_Cryptos] = await Promise.all([
          getTopLosers(5, 1),
          getTopGainers(5, 1),
          getStatics(5, 1),
          getAllCryptos(10, 1),
        ]);
        setMarketData({ losers, gainers, stats, All_Cryptos });
      } catch (err) {
        setError("Failed to fetch data");
      } finally {
        setLoading(false);
      }
    };

    fetchAllData();
  }, []);

  const fetchTrending = async () => {
    try {
      setTrendingLoading(true);
      const data = await getTrendingCryptos();
      const priorityOrder = [
        "BTC",
        "ETH",
        "SOL",
        "XRP",
        "ADA",
        "FARTCOIN",
        "LINK",
      ];

      let sortedData = [];
      priorityOrder.forEach((symbol) => {
        const found = data?.find(
          (coin) => coin.symbol?.toUpperCase() === symbol
        );
        if (found) {
          sortedData.push(found);
        }
      });
      const remaining = data?.filter(
        (c) => !priorityOrder.includes(c.symbol?.toUpperCase())
      );
      sortedData = [...sortedData, ...remaining];
      setTrending(sortedData);
    } catch (err) {
      setError("Failed to fetch trending coins");
    } finally {
      setTrendingLoading(false);
    }
  };

  return { marketData, trending, fetchTrending, error, loading, trendingLoading };
}
