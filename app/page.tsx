import React from "react";
import TaxCalculator from "../components/renderapidata";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-indigo-100 h-5 font-sans dark:bg-black">
      <main className="min-h-screen w-full max-w-3xl items-center justify-between py-32 px-16 bg-white sm:items-start">
        <div className="flex flex-col items-center">
          <h1 className="text-center font-bold text-gray-900 dark:text-white sm:text-left sm:text-4xl mt-8 mb-8">
            Let's Find Your Taxes!
          </h1>
          <h5>Yipee!!</h5>
          </div>
          <TaxCalculator />
      </main>
    </div>
  );
}


// Don’t forget to include the fetchTaxCalculation function from above, e.g. in same file or imported.


/* This App is going to do the following:

1. Ask the user their income

2. Find out what state they're in

3. Search tax brackets

4. Ask the user if they're married and have kids.

*/





/* FEDERAL TAX DATA

Use this website for date: https://bipartisanpolicy.org/explainer/2025-federal-income-tax-brackets-and-other-2025-tax-rules/

Or use this for an API calling all the tax data: https://www.api-ninjas.com/api/incometax

*/


