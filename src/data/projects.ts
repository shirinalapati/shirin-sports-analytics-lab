export type Sport = "soccer" | "basketball" | "hockey" | "baseball" | "football";

export type Project = {
  slug: string;
  title: string;
  dates: string;
  sport: Sport;
  featured?: boolean;
  blurb: string;
  detail: string;
  tags: string[];
  note?: string;
  paper?: { title: string; href: string };
  /** short recognition shown under the paper link; `{ em }` segments render in italics */
  recognition?: {
    venue: string;
    status: string;
    text: (string | { em: string })[];
  };
  href: string;
  hrefLabel: "live app" | "github";
};

export const projects: Project[] = [
  {
    slug: "passing-under-pressure",
    title: "passing under pressure",
    dates: "sep 2026",
    sport: "soccer",
    featured: true,
    blurb:
      "which teams and players take the most productive passing risks under pressure?",
    detail:
      "scores every pressured open-play pass at the 2023 fifa women's world cup on three unweighted pillars — execution versus independently trained expected completion (cpoe), attacking value created (xt added), and opponent danger after genuine turnovers — without collapsing them into one best-passer score. 64 matches, 32 national teams, 10,660 pressured passes from statsbomb open data. searchable leaderboards, team scatterplots, player compare, a pass explorer, and a methodology page with calibration. public event data only.",
    tags: ["react", "fastapi", "python", "statsbomb"],
    href: "https://passing-under-pressure.vercel.app/",
    hrefLabel: "live app",
  },
  {
    slug: "mls-value-index",
    title: "mls value index",
    dates: "feb 2026 – present",
    sport: "soccer",
    featured: true,
    blurb:
      "which current mls players provide the most compensation-efficient, position-adjusted on-ball impact?",
    detail:
      "blends 2026 season-to-date asa goals added with a 2025 full-season prior, then compares reliability-adjusted sporting impact to 2026 mlspa guaranteed compensation. value surplus and a position-percentile undervaluation score surface elite value, strong value, and undervalued labels with explicit impact and confidence floors — so high surplus without enough sporting impact cannot be mislabeled. about, rankings, team views, player profiles, and a compare tool.",
    tags: ["r", "shiny", "sqlite", "asa"],
    note: "goalkeepers excluded pending a separate model",
    href: "https://undervalued-mls.shinyapps.io/mls-value-index/",
    hrefLabel: "live app",
  },
  {
    slug: "mls-keeperiq",
    title: "mls keeperiq",
    dates: "2026",
    sport: "soccer",
    featured: true,
    blurb:
      "complete on-field keeper value — shot-stopping, handling, claiming, sweeping, passing, and fielding in one unit.",
    detail:
      "uses american soccer analysis goals added components in a common goal-equivalent unit, then applies empirical-bayes reliability adjustment and ranks keepers on a minutes-weighted keeperiq percentile (50 ≈ league median). covers 2025 final, 2026 live with rank movement, a bayesian current talent blend, style archetypes, compare, and a scouting decision tool with office exports.",
    tags: ["next.js", "typescript", "python", "duckdb"],
    href: "https://mls-goalkeeping-iq.vercel.app/",
    hrefLabel: "live app",
  },
  {
    slug: "courtmotion",
    title: "courtmotion intelligence",
    dates: "aug 2026 – sep 2026",
    sport: "basketball",
    featured: true,
    blurb:
      "which model best predicts the next four seconds of nba player and ball movement?",
    detail:
      "compares six forecasting approaches on public 2015–16 sportvu tracking: two seconds of ten-player-and-ball locations in, four seconds of predicted paths out, scored in court feet. a social gru that pools nearby-player context cut four-second player ade from 9.29 ft (constant velocity) to 5.48 ft on 94 held-out games — the only learned model to beat that baseline. 632 parsed games, 631 with eligible windows, october 27, 2015 through january 23, 2016; the dump is not a full regular season. historical tracking benchmark, not a play-calling or player-ranking tool.",
    tags: ["python", "pytorch", "fastapi", "react"],
    note: "github only — run locally from the readme",
    href: "https://github.com/shirinalapati/CourtMotion_Intelligence",
    hrefLabel: "github",
  },
  {
    slug: "nba-decision-intelligence",
    title: "nba decision intelligence",
    dates: "jun 2026 – aug 2026",
    sport: "basketball",
    featured: true,
    blurb:
      "which nba players create more team impact than the box score would predict?",
    detail:
      "scores hidden on-court impact as team-adjusted plus-minus minus an out-of-fold box-score expectation model, then shrinks the residual into season ioe percentiles. copilot, compare, role & fit, and methodology run against stored player-seasons only — tools stay deterministic; the model does not invent stats. a team-change model did not beat a mean baseline, so fit finder is a need screen rather than an acquisition predictor. 4,474 player-seasons, 2018–19 through 2025–26; public window 2023–24 through 2025–26.",
    tags: ["react", "fastapi", "python", "postgresql"],
    note: "30 teams · 4,474 player-seasons",
    href: "https://github.com/shirinalapati/NBA-Decision-Intelligence",
    hrefLabel: "github",
  },
  {
    slug: "developmentiq",
    title: "developmentiq",
    dates: "may 2026 – jul 2026",
    sport: "basketball",
    featured: true,
    blurb:
      "which skill improvement would create the most value for this college basketball player on this team right now?",
    detail:
      "scores every player × skill combination with a development priority score that combines improvement opportunity, team need, role/minutes leverage, realism, and basketball impact. includes a development leverage leaderboard, team needs map, player profiles, and an improvement simulator across 102 teams and 900+ rotation players.",
    tags: ["react", "fastapi", "python", "sqlite"],
    note: "102 teams · 900+ rotation players",
    href: "https://college-basketball-player-development-tool.vercel.app/",
    hrefLabel: "live app",
  },
  {
    slug: "nba-undervalued",
    title: "nba undervalued players",
    dates: "jan 2026 – apr 2026",
    sport: "basketball",
    blurb:
      "ranks 2025–26 rotation players with a five-pillar undervalued player score — not raw production alone.",
    detail:
      "uvps blends offensive skill, defensive skill, holistic impact, role efficiency, and salary efficiency from public stats and salaries. inputs are winsorized and cross-sectionally normalized before weighting. searchable leaderboard, market views, and player profiles with pillar breakdowns. exploratory — not betting or contract advice.",
    tags: ["react", "typescript", "python", "recharts"],
    href: "https://2025-2026-nba-undervalued-players-a.vercel.app/",
    hrefLabel: "live app",
  },
  {
    slug: "nba-lineup",
    title: "nba lineup intelligence",
    dates: "jan 2026 – apr 2026",
    sport: "basketball",
    blurb:
      "every five-man lineup in 2025–26 — efficiency splits, minute floors, and an underrated-lineup score.",
    detail:
      "ingests league data into sqlite, exposes a fastapi service for lineups, filters, and a substitution simulator, and ships react and streamlit front ends so the same logic runs locally, on the api, and in the cloud.",
    tags: ["fastapi", "streamlit", "sqlite", "react"],
    href: "https://2026-nba-lineup-intelligence.streamlit.app/",
    hrefLabel: "live app",
  },
  {
    slug: "courtvision",
    title: "courtvision",
    dates: "jan 2026 – mar 2026",
    sport: "basketball",
    blurb:
      "march madness matchup intelligence — style scores and scouting-style paths through a 64-team field.",
    detail:
      "converts regular-season team metrics into normalized style scores, compares matchup-specific strengths and weaknesses, and generates explanations for why one team may have a cleaner tactical path. compare any two teams in the bracket.",
    tags: ["react", "fastapi", "sqlite", "python"],
    href: "https://2026-march-madness-ebon.vercel.app/",
    hrefLabel: "live app",
  },
  {
    slug: "nfl-predictability",
    title: "predictability without punishment",
    dates: "aug 2026",
    sport: "football",
    featured: true,
    blurb:
      "how predictable was every nfl offense before the snap in 2025 — and did it matter?",
    detail:
      "leakage-safe walk-forward run/pass probabilities for 34,502 designed 2025 calls, including playoffs. xgboost reached 0.495 log loss and 0.829 roc-auc. atlanta was most predictable (71.0% raw, opi 135.5); green bay least (63.5%, opi 72.1). opi and epa/play had a −0.33 spearman relationship — descriptive, not causal. public nflverse pbp and participation; no post-snap features.",
    tags: ["python", "xgboost", "nflverse"],
    href: "https://nflpredictability.streamlit.app/",
    hrefLabel: "live app",
  },
  {
    slug: "nhl-xg",
    title: "nhl expected goals",
    dates: "jan 2026 – apr 2026",
    sport: "hockey",
    blurb:
      "an interpretable logistic xg model that separates shot quality from results.",
    detail:
      "sql window functions engineer shot context (rebound/rush, game state); python derives distance and angle. trained with a strict time-based split and evaluated with roc-auc, log loss, and brier. streamlit app with shot maps, leaderboards, and diagnostics.",
    tags: ["python", "sql", "streamlit", "sklearn"],
    href: "https://nhl-xg-model.streamlit.app/",
    hrefLabel: "live app",
  },
  {
    slug: "nhl-playback",
    title: "nhl game playback",
    dates: "oct 2025 – apr 2026",
    sport: "hockey",
    blurb:
      "replay-driven xg, momentum, and pressure modeling for every 2025–26 regular-season game.",
    detail:
      "an event-level playback engine simulates games in time so you can see when momentum shifts, how pressure sequences develop, and how shot quality accumulates. includes key-moment detection, cumulative threat curves, rolling pressure windows, and rink maps from public nhl pbp.",
    tags: ["python", "sqlite", "plotly", "streamlit"],
    href: "https://nhl-playback-analytics.streamlit.app/",
    hrefLabel: "live app",
  },
  {
    slug: "zone-entry",
    title: "zone entry analysis",
    dates: "nov 2025 – apr 2026",
    sport: "hockey",
    blurb:
      "inferred offensive-zone entries and post-entry shot generation — without tracking data.",
    detail:
      "nhl play-by-play from 2024–26, measuring shot timing, 5s/10s conversion, and a distance-based shot quality index. python + sqlite (ctes, window functions) with a streamlit dashboard for league, team, and player views.",
    tags: ["python", "sqlite", "streamlit"],
    href: "https://zone-entry-analysis.streamlit.app/",
    hrefLabel: "live app",
  },
  {
    slug: "sf-giants-depth-chart",
    title: "sf giants depth chart",
    dates: "nov – dec 2026",
    sport: "baseball",
    featured: true,
    blurb:
      "who plays next at every position, and who is allowed to?",
    detail:
      "a three-tier roster planner for the san francisco giants, built with a teammate for a database course: a browser front end, a java 17 server, and a sqlite database reached through jdbc, with every sql statement written by hand and no orm. drag to rank the depth chart at 11 positions, add players from a 7,869-player catalog at a chosen rank, and make roster moves under the 26-man and 40-man limits, with up to two corresponding moves that save together or not at all. dated injured-list placements keep their history, and planned 60-day il stints hold 40-man spots until opening day. five bcnf tables hold 8,041 rows with no nulls; 26 java integration tests run on temporary databases, and a 15-slide presentation mode reads its numbers live from the database.",
    tags: ["java", "jdbc", "sqlite", "javascript"],
    note: "public demo — edits are shared and reset on each deploy",
    href: "https://sf-giants-depth-chart-production.up.railway.app/",
    hrefLabel: "live app",
  },
  {
    slug: "mlb-strikeout-forecast-lab",
    title: "mlb strikeout forecast lab",
    dates: "dec 2026",
    sport: "baseball",
    featured: true,
    blurb:
      "how many strikeouts will each mlb pitcher record in 2027?",
    detail:
      "forecasts 2027 regular-season strikeouts for all 867 eligible pitchers (100+ career batters faced) as projected batters faced × projected strikeout rate, each with an 80% range. the 2026 forecasts were frozen before the season was scored: across 875 pitchers, the model missed by 25.2 strikeouts on average against 30.8 for repeating last season's total, 5.6 fewer per pitcher (95% ci 4.3–7.0), and its 80% ranges held 80.5% of actual totals. the gain comes from forecasting workload, mostly for pitchers who did not pitch in 2026; for those who did, the model was only 1.0 strikeout closer (95% ci −0.5 to 2.5). searchable 2027 projections that explain every excluded name, a 2026 accuracy view with the largest misses and per-pitcher drill-downs, and a six-screen presentation mode. built from the lahman database, the mlb stats api and the chadwick register.",
    tags: ["python", "react", "typescript", "mlb stats api", "lahman"],
    href: "https://mlb-strikeout-forecast-lab.vercel.app/",
    hrefLabel: "live app",
    paper: {
      title: "forecasting 2027 mlb pitcher strikeouts",
      href: "https://mlb-strikeout-forecast-lab.vercel.app/report.pdf",
    },
  },
  {
    slug: "trade-deadline-decision-lab",
    title: "trade deadline decision lab",
    dates: "nov – dec 2026",
    sport: "baseball",
    featured: true,
    blurb:
      "which 2026 mlb trade-deadline deals made sense on deadline day?",
    detail:
      "evaluates 26 of the biggest trades at the august 3, 2026 deadline — all of mlb.com's top 25 deals plus one — using only what each club could know when it made the deal: pre-trade war stints, statcast before the trade date, standings entering the day, and prospect ranks published by deadline night. every side gets a market view (surplus value at the price of a win) and a context view (rest-of-season wins priced by the club's playoff leverage from a monte carlo simulation), and each trade shows the postseason-berth value at which it would break even instead of assuming one. the clearest calls: detroit's tarik skubal sale (+$104m, positive in all 22 single-assumption scenarios) and boston's adley rutschman purchase (−$77m, negative in all 22). 25 historical deadline trades from 2014–2023 supply analogs and an honest backtest, and the in-browser model recomputes every verdict as you change the assumptions.",
    tags: ["python", "react", "typescript", "mlb stats api", "statcast"],
    href: "https://trade-deadline-decision-lab.vercel.app/",
    hrefLabel: "live app",
    paper: {
      title:
        "trade deadline decision lab: evaluating the 2026 mlb deadline with deadline-day information",
      href: "https://github.com/shirinalapati/Trade-Deadline-Decision-Lab/blob/main/report.md",
    },
  },
  {
    slug: "international-scouting-strategy-lab",
    title: "international scouting strategy lab",
    dates: "nov 2026",
    sport: "baseball",
    featured: true,
    blurb:
      "where should baseball organizations invest their next scouting dollar?",
    detail:
      "an international baseball acquisition research and decision-support platform built on 10,817 international amateur signings recorded by mlb from 2015-16 to 2026 — a window chosen after a coverage audit showed earlier transaction records were incomplete and skewed toward future big leaguers. players are followed over equal windows, counted both ways around the cancelled 2020 season: 17–18% reached double-a and 4–5% the majors within seven seasons. reported bonuses track development steeply (15% to 49% reaching double-a within five playable seasons from $300k to $2m+), and publicly reported $300k+ deals took at least half of every period's bonus pools. ranked prospects, about 3% of signings, produced roughly 30% of their classes' mlb playing time: a high-yield minority, while most playing time came from players outside the public rankings. a scouting planner allocates scout-days across markets under explicit assumptions and shows which ones drive the answer, keeping public evidence and hypothetical inputs separate.",
    tags: ["python", "react", "typescript", "mlb stats api", "optimization"],
    href: "https://shirinalapati.github.io/International-Scouting-Strategy-Lab/",
    hrefLabel: "live app",
    paper: {
      title:
        "international scouting strategy lab: historical acquisition evidence and decision-making under uncertainty",
      href: "https://github.com/shirinalapati/International-Scouting-Strategy-Lab/blob/main/reports/research_report.md",
    },
  },
  {
    slug: "fantasy-projection-lab",
    title: "fantasy projection lab",
    dates: "nov – dec 2026",
    sport: "baseball",
    featured: true,
    blurb:
      "which baseball statistics actually improve next-season forecasts — and does that carry over to fantasy categories?",
    detail:
      "an interactive research app that builds on projection signal lab. it tests 163 public statistics in 208 statistic-and-target tests across six player-performance targets, then extends the same framework to four fantasy baseball categories: home runs, stolen bases, era, and whip. visitors can explore which statistics improved historical predictions, see player-specific examples, and compare forecasting approaches.",
    tags: ["python", "react", "typescript", "statcast", "machine learning"],
    recognition: {
      venue: "mit sloan sports analytics conference 2027",
      status: "research abstract selected; invited to submit full paper",
      text: ["full research manuscript submitted for review."],
    },
    href: "https://app-fj9c.vercel.app/",
    hrefLabel: "live app",
  },
  {
    slug: "projection-signal-lab",
    title: "projection signal lab",
    dates: "2026",
    sport: "baseball",
    featured: true,
    blurb:
      "which baseball metrics predict next-season performance — and which are better used to explain it?",
    detail:
      "an expanding-window projection study across hitting, pitching, baserunning, defense, and overall value. each metric gets a verdict — projection, diagnostic, or insufficient evidence — based on out-of-time validation against strong baselines (age, playing time, multi-year history, park). includes metric passports, a reliability map, feature audits, and a full glossary. stuff+ scores come from arsenal intelligence and are tested for incremental fip forecast value.",
    tags: ["react", "typescript", "python", "statcast"],
    href: "https://future-predictor-green.vercel.app/",
    hrefLabel: "live app",
  },
  {
    slug: "arsenal-forecasting",
    title: "arsenal forecasting",
    dates: "oct 2026",
    sport: "baseball",
    featured: true,
    blurb:
      "can we forecast next-season mlb pitcher arsenals well enough to beat “same as last year”?",
    detail:
      "two independent approaches, each locked before scoring, then combined into one 2027 forecast. 2021–2026 statcast season aggregates; test year 2025→2026 (412 pitchers). the official mix model beat last year’s usage by 4.9% on total-variation error; the steadier reading is about 2.0% better than simple shrinkage. who will change ranks above chance, but most movement stays unpredictable, and the benefit to hitters is untested. the app has 2027 mix forecasts, a change watchlist, evaluation, and a 15-minute presentation.",
    tags: ["react", "python", "lightgbm", "statcast"],
    href: "https://shirinalapati.github.io/arsenal-forecasting/",
    hrefLabel: "live app",
  },
  {
    slug: "game-of-inches",
    title: "game of inches",
    dates: "2026",
    sport: "baseball",
    featured: true,
    blurb:
      "a 3d replay of how an outfielder’s starting position can change a catch. built for the 2026 smt data challenge.",
    detail:
      "compares the recorded route with a simulated ghost fielder who starts at the league-average spot for that outfield position. estimated catch probabilities use a published statcast distance-and-opportunity-time chart, with an adjustment for running backward. distance saved is how much less ground the actual start needed. san josé state university, team 227, with ethan nepo and jacob crumley. 3d stadium and player assets adapted from solomon gumball’s baseball-sim.",
    tags: ["react", "three.js", "smt"],
    note: "2026 smt data challenge · honorable mention",
    href: "https://shirinalapati.github.io/smt-shift-replay/#/",
    hrefLabel: "live app",
  },
  {
    slug: "pitchvision",
    title: "pitchvision",
    dates: "2026",
    sport: "baseball",
    featured: true,
    blurb:
      "which pitches look the same for the first 150 milliseconds — and does that similarity predict whiffs better than a simpler description of the flight?",
    detail:
      "2026 regular-season statcast. a contrastive transformer embeds the early trajectory; the app shows arsenal overlap, pair paths, and adjusted whiff association. on the frozen test (aug 30–sep 26) the embedding slightly beat geometric separation and lost to raw differences in velocity, release, and movement. september 27 is a separate prospective holdout. not a stuff grade, and not a measurement of what a hitter sees.",
    tags: ["react", "fastapi", "pytorch", "statcast"],
    href: "https://pitchvision-production-c5b4.up.railway.app/",
    hrefLabel: "live app",
  },
  {
    slug: "pitchiq-live",
    title: "pitchiq live",
    dates: "2026",
    sport: "baseball",
    featured: true,
    blurb:
      "what pitch should come next — type and location — if the goal is estimated pitcher run value?",
    detail:
      "live decision support during a game. after each pitch it ranks the pitch types and location regions that pitcher actually uses, by estimated run value, with a support floor. lightgbm on 2023–2026 statcast; profiles are as of the day before the pitch. the pitch that was thrown is not the correct answer, and the score is not a claim that the recommendation was causally optimal.",
    tags: ["python", "lightgbm", "fastapi", "statcast"],
    href: "https://pitchiq-live-production.up.railway.app/",
    hrefLabel: "live app",
  },
  {
    slug: "arsenal-intelligence",
    title: "arsenal intelligence",
    dates: "nov 2025 – mar 2026",
    sport: "baseball",
    blurb:
      "stuff+ and arsenal stuff+ from 2.16m statcast pitches — swing-and-miss from physical traits.",
    detail:
      "role-specific logistic models for starters and relievers, shap explainability, ranked leaderboards with 2023–2025 filters, and an interactive pitcher explorer. public statcast, built to be interpretable.",
    tags: ["python", "streamlit", "shap", "statcast"],
    href: "https://arsenalintelligence.streamlit.app/",
    hrefLabel: "live app",
  },
  {
    slug: "mlb-undervalued-pitchers",
    title: "mlb undervalued pitchers",
    dates: "jan 2026 – feb 2026",
    sport: "baseball",
    blurb:
      "an interpretable undervalued pitcher score across six indices for the 2025 season.",
    detail:
      "combines fangraphs data with dominance, command, run prevention, stuff quality, luck adjustment, and salary efficiency to surface pitching talent the market may be missing.",
    tags: ["react", "python", "fangraphs"],
    href: "https://2025-mlb-undervalued-pitchers.vercel.app/",
    hrefLabel: "live app",
  },
  {
    slug: "mlb-undervalued-hitters",
    title: "mlb undervalued hitters",
    dates: "oct 2025 – nov 2025",
    sport: "baseball",
    blurb:
      "350 hitters, 200+ pa, ranked by a custom undervalued-player formula for 2025.",
    detail:
      "a public table of basic and advanced stats plus a full leaderboard so fans can see who was quietly productive — and appreciate the ones everyone already knew about.",
    tags: ["python", "flask"],
    href: "https://salapati.pythonanywhere.com/",
    hrefLabel: "live app",
  },
  {
    slug: "mlb-lineup-intelligence",
    title: "mlb lineup intelligence",
    dates: "2026",
    sport: "baseball",
    blurb:
      "how much does batting order actually matter? a markov engine and 362,880-order optimizer.",
    detail:
      "across 3,790 team-games, the typical gap vs the best order of the same nine was 0.014 runs/game (~2.3 runs per 162). about 72% of lineups were already within 0.02 r/g of optimum — personnel usually dwarfs slotting. adjacent-hitter chemistry did not beat a talent-only baseline, so the optimizer does not use it.",
    tags: ["python", "markov", "research"],
    note: "github only — no live app",
    href: "https://github.com/shirinalapati/lineup-intelligence",
    hrefLabel: "github",
  },
  {
    slug: "pitcheriq",
    title: "pitcheriq",
    dates: "2025",
    sport: "baseball",
    blurb:
      "side-by-side mlb arsenal comparison with a custom usage-weighted stuff score.",
    detail:
      "browse starters and relievers across all 30 teams, inspect movement, location, usage, velocity, spin, and contact, and evaluate free-agent arms. fastapi + sqlite backend, react frontend, public 2025 statcast.",
    tags: ["react", "fastapi", "sqlite", "statcast"],
    href: "https://2025-pitcher-comparison.vercel.app/",
    hrefLabel: "live app",
  },
];

export const sportSections: { id: Sport; n: string }[] = [
  { id: "baseball", n: "01" },
  { id: "basketball", n: "02" },
  { id: "football", n: "03" },
  { id: "soccer", n: "04" },
  { id: "hockey", n: "05" },
];

export const socials = {
  github: "https://github.com/shirinalapati",
  linkedin: "https://linkedin.com/in/shirin-alapati-a26171356",
  x: "https://x.com/ShirinAnalytics",
};
