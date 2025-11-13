import Image from "next/image";


export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-indigo-100 h-5 font-sans dark:bg-black">
      <main className="min-h-screen w-full max-w-3xl items-center justify-between py-32 px-16 bg-white sm:items-start">
        <div className="flex flex-col items-center">
        <Image
          className="dark:invert rounded-3xl shadow-lg"
          src="/Logo small.png"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />
          <h1 className="text-center font-bold text-gray-900 dark:text-white sm:text-left sm:text-4xl mt-8 mb-8">
            Brett's LLM Web App!
          </h1>
          </div>
          <p className="text-lg m-6">This Web Application handles Stock Market P/E ratios. We take the data you give us and generate the current P/E ratio. Showing how it compares to normal P/E rates.</p>
          <p className="text-lg m-6">If you're having trouble thinking of different businesses you want to check. I've integrated ChatGPT's AI into the next page. Feel free to ask it for suggestions!</p>
          <button className="animate-bounce rounded-full p-4 bg-teal-400 ">Click To Continue</button>
      </main>
    </div>
  );
}
