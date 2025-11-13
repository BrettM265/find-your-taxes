import Image from "next/image";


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
          <p className="text-lg m-6">First let's Find out your Income</p>
          <button></button>
          <p className="text-lg m-6">If you're having trouble thinking of different businesses you want to check. I've integrated ChatGPT's AI into the next page. Feel free to ask it for suggestions!</p>
          <button className="animate-bounce rounded-full p-4 bg-teal-400 ">Click To Continue</button>
      </main>
    </div>
  );
}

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


