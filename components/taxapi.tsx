async function fetchTaxCalculation(
  income: number,
  country: string,
  region: string,
  filingStatus: string,
  deductions?: number,
  credits?: number,
  selfEmployed?: boolean
) {
  const apiURL = "https://api.api-ninjas.com/v1/incometaxcalculator";

  const url = new URL(apiURL);
  url.searchParams.append("income", income.toString());
  url.searchParams.append("country", country);
  url.searchParams.append("region", region);
  url.searchParams.append("filing_status", filingStatus);

  if (deductions !== undefined) {
    url.searchParams.append("deductions", deductions.toString());
  }
  if (credits !== undefined) {
    url.searchParams.append("credits", credits.toString());
  }
  if (selfEmployed !== undefined) {
    url.searchParams.append("self_employed", selfEmployed ? "true" : "false");
  }

  const response = await fetch(url.toString(), {
    method: "GET",
    headers: {
      "X-Api-Key": process.env.NEXT_PUBLIC_API_NINJAS_KEY!,
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(`API error: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();
  return data;
}
export { fetchTaxCalculation };