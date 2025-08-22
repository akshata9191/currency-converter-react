import { useEffect, useState } from "react";
import Input from "./Components/Input";
import useCurr from "./Hook/useCurr";
import { motion } from "framer-motion";
import { Loader2, Moon, Sun } from "lucide-react";

export default function App() {
  const [amount, setAmount] = useState(0);
  const [from, setFrom] = useState("usd");
  const [to, setTo] = useState("inr");
  const [convAmt, setConvAmt] = useState(0);
  const [loading, setLoading] = useState(false);
  const [theme, setTheme] = useState("light");

  const { data: currInfo, loading: ratesLoading, error } = useCurr(from);
  const options = Object.keys(currInfo);

  // Theme Setup
  useEffect(() => {
    const stored = localStorage.getItem("theme");
    const prefersDark =
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initial = stored || (prefersDark ? "dark" : "light");
    setTheme(initial);
    document.documentElement.classList.toggle("dark", initial === "dark");
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    localStorage.setItem("theme", next);
    document.documentElement.classList.toggle("dark", next === "dark");
  };

  const swap = () => {
    setFrom(to);
    setTo(from);
    setAmount(convAmt);
    setConvAmt(amount);
  };

  const convert = () => {
    if (!currInfo || Object.keys(currInfo).length === 0) {
      setConvAmt(0);
      return;
    }
    const rate = currInfo[to];
    setConvAmt(rate ? Number((amount * rate).toFixed(4)) : 0);
  };

  return (
    <div className="w-full min-h-screen flex justify-center items-center p-4 transition-colors duration-300
                    bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500
                    dark:from-slate-900 dark:via-indigo-950 dark:to-purple-950">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative w-full max-w-lg backdrop-blur-xl bg-white/20 dark:bg-white/10 border border-white/30 dark:border-white/20 rounded-2xl shadow-2xl p-6 sm:p-8"
      >
        {/* Theme Toggle */}
        <button
          aria-label="Toggle theme"
          onClick={toggleTheme}
          className="absolute right-4 top-4 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium border border-white/40 dark:border-white/20 bg-white/30 dark:bg-white/10 text-zinc-900 dark:text-zinc-100 hover:bg-white/40 dark:hover:bg-white/20 transition"
        >
          {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          {theme === "dark" ? "Light" : "Dark"}
        </button>

        <h1 className="text-2xl sm:text-3xl font-bold text-white text-center mb-6 drop-shadow-md">
          🌎 Currency Converter
        </h1>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            convert();
          }}
          className="space-y-5"
        >
          {/* From Input */}
          <Input
            label="From"
            amount={amount}
            currencyOptions={options}
            onCurrencyChange={(currency) => setFrom(currency)}
            selectCurrency={from}
            onAmountChange={(n) => setAmount(n)}
          />

          {/* Swap Button */}
          <div className="flex justify-center">
            <motion.button
              type="button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={swap}
              className="bg-white/30 dark:bg-white/10 hover:bg-white/40 dark:hover:bg-white/20 backdrop-blur-md border border-white/50 dark:border-white/20 shadow-md px-5 py-2 rounded-lg text-white font-semibold"
            >
              🔄 Swap
            </motion.button>
          </div>

          {/* To Input */}
          <Input
            label="To"
            amount={convAmt}
            currencyOptions={options}
            onCurrencyChange={(currency) => setTo(currency)}
            selectCurrency={to}
            amountDisable
          />

          {/* Convert Button */}
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            type="submit"
            disabled={ratesLoading || loading || !amount}
            className={`w-full py-3 rounded-xl shadow-lg flex items-center justify-center gap-2 font-semibold transition
              ${ratesLoading || loading || !amount
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700 dark:bg-indigo-600 dark:hover:bg-indigo-700 text-white"}`}
          >
            {loading || ratesLoading ? (
              <Loader2 className="animate-spin" size={20} />
            ) : (
              `Convert ${from.toUpperCase()} → ${to.toUpperCase()}`
            )}
          </motion.button>

          {/* Error Message */}
          {error && (
            <p className={`text-center mt-3 ${error.includes("cached") ? "text-yellow-400" : "text-red-400"}`}>
              {error}
            </p>
          )}
        </form>
      </motion.div>
    </div>
  );
}
