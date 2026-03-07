import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { getProducts } from "../redux/actions/products";
import { getOrder } from "../redux/actions/orders";
import { getUsers } from "../redux/actions/auth";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

const USD_TO_INR = 88;
const OUNCE_TO_GRAM = 31.1035;
const INDIA_RETAIL_MULTIPLIER = 2.35;

export default function Dashboard() {
  const dispatch = useDispatch();

  const userData = useSelector((state) => state?.authReducer?.users);
  const orderData = useSelector((state) => state?.order?.orders);
  const productData = useSelector(
    (state) => state?.products?.products?.products
  );

  const [range, setRange] = useState("1y");
  const [interval, setInterval] = useState("1mo");

  const [goldChart, setGoldChart] = useState({
    labels: [],
    datasets: [],
  });

  const fetchGoldData = async () => {
    try {
      const url = `https://query1.finance.yahoo.com/v8/finance/chart/GC=F?range=${range}&interval=${interval}`;

      const res = await axios.get(
        `https://api.allorigins.win/raw?url=${encodeURIComponent(url)}`
      );

      const result = res.data?.chart?.result?.[0];
      if (!result) return;

      const prices = result.indicators.quote[0].close;
      const timestamps = result.timestamp;

      const filtered = prices
        .map((price, index) => ({
          price,
          time: timestamps[index],
        }))
        .filter((item) => item.price !== null);

      setGoldChart({
        labels: filtered.map((item) =>
          new Date(item.time * 1000).toLocaleDateString("en-IN", {
            month: "short",
            year: "numeric",
          })
        ),
        datasets: [
          {
            label: "24K Gold (India Retail • 1g • INR)",
            data: filtered.map((item) => {
              const internationalPerGram =
                (item.price * USD_TO_INR) / OUNCE_TO_GRAM;

              const indiaRetailPrice =
                internationalPerGram * INDIA_RETAIL_MULTIPLIER;

              return indiaRetailPrice;
            }),
            borderColor: "#a855f7",
            backgroundColor: "rgba(168,85,247,0.25)",
            tension: 0.4,
            pointRadius: 3,
          },
        ],
      });
    } catch (error) {
      console.error("Gold API Error:", error);
    }
  };

  useEffect(() => {
    dispatch(getProducts());
    dispatch(getOrder());
    dispatch(getUsers());
  }, []);

  useEffect(() => {
    fetchGoldData();
  }, [range, interval]);

  return (
    <div className="min-h-screen bg-black text-white p-6">

      <h2 className="text-2xl text-purple-400 mb-6 font-semibold">
        Dashboard
      </h2>

      {/* ===== STATS ===== */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <StatCard title="Products" value={productData?.length || 0} />

        <StatCard title="Customers" value={userData?.length || 0} />

        <StatCard title="Orders" value={orderData?.length || 0} />

      </div>

      {/* ===== GOLD CHART ===== */}

      

    </div>
  );
}

/* ================= STAT CARD ================= */

function StatCard({ title, value }) {
  return (
    <div className="p-6 rounded-xl 
    bg-white/5 backdrop-blur-lg 
    border border-purple-900
    shadow-[0_0_15px_rgba(168,85,247,0.25)]
    hover:shadow-[0_0_25px_rgba(168,85,247,0.45)]
    transition">

      <p className="text-purple-300">{title}</p>

      <h3 className="text-3xl text-purple-400 font-bold mt-2">
        {value}
      </h3>

    </div>
  );
}