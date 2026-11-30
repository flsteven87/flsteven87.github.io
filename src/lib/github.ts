const LOGIN = "flsteven87";

export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface ContributionCalendar {
  total: number;
  weeks: ContributionDay[][];
}

const LEVELS: Record<string, ContributionDay["level"]> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

/** The public contribution calendar for the last year, private contributions included as GitHub shows them. */
export async function getContributionCalendar(): Promise<ContributionCalendar> {
  const token = import.meta.env.GITHUB_TOKEN;
  if (!token) throw new Error("GITHUB_TOKEN is required to build the contribution graph");

  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: { Authorization: `bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      query: `query { user(login: "${LOGIN}") { contributionsCollection { contributionCalendar {
        totalContributions
        weeks { contributionDays { date contributionCount contributionLevel } }
      } } } }`,
    }),
  });
  const data = await res.json();
  const calendar = data?.data?.user?.contributionsCollection?.contributionCalendar;
  if (!calendar) throw new Error(`GitHub contribution query failed: ${JSON.stringify(data)}`);

  return {
    total: calendar.totalContributions,
    weeks: calendar.weeks.map((w: any) =>
      w.contributionDays.map((d: any) => ({
        date: d.date,
        count: d.contributionCount,
        level: LEVELS[d.contributionLevel] ?? 0,
      })),
    ),
  };
}
