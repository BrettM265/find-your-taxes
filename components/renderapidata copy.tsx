// This is the working component file with no styling. 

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

  useEffect(() => {
    async function getTax() {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchTaxCalculation(income, "US", region, filingStatus);
        setResult(data as TaxResult);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    getTax();
  }, [income, region, filingStatus]);
{/* You need to Style this entire section */}
  return (
    <div>
      <h2>Tax Calculator</h2>
      <label>
        Income:{" "}
        <input
          type="number"
          value={income}
          onChange={(e) => setIncome(Number(e.target.value))}
        />
      </label>
      <label>
        Region (State):{" "}
        <input
          type="text"
          value={region}
          onChange={(e) => setRegion(e.target.value)}
        />
      </label>
      <label>
        Filing Status:{" "}
        <select
          value={filingStatus}
          onChange={(e) => setFilingStatus(e.target.value)}
        >
          <option value="single">Single</option>
          <option value="married">Married (Joint)</option>
          <option value="married_separate">Married (Separate)</option>
          <option value="head_of_household">Head of Household</option>
        </select>
      </label>

      {loading && <p>Loading…</p>}
      {error && <p style={{ color: "red" }}>Error: {error}</p>}

      {result && (
        <div>
            {/* You need to Style this as the results */}
          <p>Taxable Income: {result.taxable_income}</p>
          <p>Federal Taxes Owed: {result.federal_taxes_owed}</p>
        </div>
      )}
    </div>
  );
}