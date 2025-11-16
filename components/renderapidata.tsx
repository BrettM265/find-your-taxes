"use client";

import { fetchTaxCalculation } from "../components/taxapi";
import { useState, useEffect } from "react";

type TaxResult = {
  country: string;
  region: string;
  income: number;
  taxable_income: number;
  federal_taxes_owed: number;
  total_taxes_owed: number;
  income_after_tax: number;
  // … include other fields you want from the API response
};

export default function TaxCalculator() {
  const [income, setIncome] = useState<number>(100000);
  const [region, setRegion] = useState<string>("CA");
  const [filingStatus, setFilingStatus] = useState<string>("single");
  const [result, setResult] = useState<TaxResult | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleCalculate = async () => {
    try {
      setLoading(true);
      setError("");
      setResult(null);

      const res = await fetch(
        `https://api.api-ninjas.com/v1/taxes?income=${income}&state=${region}&filing_status=${filingStatus}`,
        {
          headers: {
            "X-Api-Key": process.env.NEXT_PUBLIC_API_NINJAS_KEY,
          },
        }
      );

      if (!res.ok) {
        throw new Error(`API error: ${res.status}`);
      }

      const data = await res.json();
      setResult(data);
    } catch (err) {
      setError(err.message || "Unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
  <div className="max-w-xl mx-auto mt-10 p-6 bg-white shadow-lg rounded-xl border border-gray-200">
    <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
      Tax Calculator
    </h2>

    <div className="space-y-4">
      <label className="block">
        <span className="text-gray-700 font-medium">Income</span>
        <input
          type="number"
          value={income}
          onChange={(e) => setIncome(Number(e.target.value))}
          className="mt-1 w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
          placeholder="Enter yearly income"
        />
      </label>

      <label className="block">
        <span className="text-gray-700 font-medium">Region (State)</span>
        <input
          type="text"
          value={region}
          onChange={(e) => setRegion(e.target.value)}
          className="mt-1 w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
          placeholder="e.g. CA, TX, NY"
        />
      </label>

      <label className="block">
        <span className="text-gray-700 font-medium">Filing Status</span>
        <select
          value={filingStatus}
          onChange={(e) => setFilingStatus(e.target.value)}
          className="mt-1 w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
        >
          <option value="single">Single</option>
          <option value="married">Married (Joint)</option>
          <option value="married_separate">Married (Separate)</option>
          <option value="head_of_household">Head of Household</option>
        </select>
      </label>
<button
  onClick={handleCalculate}
  className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-lg transition"
>
  Calculate Taxes
</button>
      {loading && (
        <p className="text-blue-600 font-medium animate-pulse">Loading…</p>
      )}

      {error && (
        <p className="text-red-600 font-semibold">Error: {error}</p>
      )}

      {result && (
        <div className="mt-6 p-4 bg-gray-50 border border-gray-200 rounded-lg">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">
            Results
          </h3>

          <p className="text-gray-700">
            <span className="font-medium">Taxable Income:</span>{" "}
            ${result.taxable_income.toLocaleString()}
          </p>

          <p className="text-gray-700">
            <span className="font-medium">Federal Taxes Owed:</span>{" "}
            ${result.federal_taxes_owed.toLocaleString()}
          </p>
        </div>
      )}
    </div>
  </div>
);
}