import { useId } from "react";

function Input({
  label,
  amount,
  onAmountChange,
  onCurrencyChange,
  currencyOptions = [],
  selectCurrency = "usd",
  amountDisable = false,
  currencyDisable = false,
  className = "",
}) {
  const amountInputId = useId();

  return (
    <div
      className={`rounded-xl p-4 flex flex-col sm:flex-row sm:items-center gap-3
                  backdrop-blur-md border bg-white/40 border-white/30
                  dark:bg-white/10 dark:border-white/20 ${className}`}
    >
      {/* Amount Input */}
      <div className="w-full sm:w-1/2">
        <label
          htmlFor={amountInputId}
          className="font-semibold text-zinc-800 dark:text-zinc-100"
        >
          {label}
        </label>
        <input
          id={amountInputId}
          type="number"
          placeholder="Enter amount"
          disabled={amountDisable}
          className="w-full mt-1 px-3 py-2 rounded-lg outline-none transition focus:ring-2 focus:ring-blue-400
                     bg-white/80 text-zinc-900 placeholder:text-zinc-500
                     dark:bg-zinc-900/60 dark:text-zinc-100 dark:placeholder:text-zinc-400"
          value={amount}
          onChange={(e) =>
            onAmountChange && onAmountChange(Number(e.target.value))
          }
        />
      </div>

      {/* Currency Selector */}
      <div className="w-full sm:w-1/2">
        <p className="font-semibold text-zinc-800 dark:text-zinc-100 mb-1">
          Currency
        </p>
        <select
          className="w-full px-3 py-2 rounded-lg outline-none cursor-pointer transition focus:ring-2 focus:ring-blue-400
                     bg-white/80 text-zinc-900
                     dark:bg-zinc-900/60 dark:text-zinc-100"
          value={selectCurrency}
          onChange={(e) =>
            onCurrencyChange && onCurrencyChange(e.target.value)
          }
          disabled={currencyDisable}
        >
          {currencyOptions.map((currency) => (
            <option key={currency} value={currency}>
              {currency.toUpperCase()}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default Input;
