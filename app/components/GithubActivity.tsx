import React from "react";

export default function GithubActivity() {
  // Simple deterministic generation for the mock commit grid
  const renderSquares = () => {
    const squares = [];
    const seed = "onkarpatil";
    for (let currentWeek = 0; currentWeek < 52; currentWeek++) {
      for (let day = 0; day < 7; day++) {
        // pseudo-random color based on index to look like actual activity
        const val = (currentWeek * 7 + day) % seed.length;
        const val2 = (currentWeek * day) % 11;
        
        let colorClass = "bg-muted"; // 0 commits
        if (val2 === 0) colorClass = "bg-green-300 dark:bg-green-900/40"; // low
        else if (val2 === 1 && val > 3) colorClass = "bg-green-400 dark:bg-green-700/60"; // med
        else if (val2 === 2 && val > 5) colorClass = "bg-green-500 dark:bg-green-600/80"; // high
        else if (val2 === 3 && val === 7) colorClass = "bg-green-600 dark:bg-green-500"; // max

        squares.push(
          <div
            key={`${currentWeek}-${day}`}
            className={`h-[10px] w-[10px] rounded-[2px] ${colorClass}`}
          />
        );
      }
    }
    return squares;
  };

  return (
    <section className="py-6 overflow-hidden">
      <h2 className="mb-6 text-2xl font-serif text-foreground">
        Github Activities <span className="text-muted-foreground font-light">#</span>
      </h2>

      <div className="flex flex-col gap-2 rounded-xl border border-border/50 bg-card p-5">
        <div className="flex text-xs text-muted-foreground w-full justify-between pb-2 pe-4">
          <span>Mar</span><span>Apr</span><span>May</span><span>Jun</span>
          <span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span>
          <span>Nov</span><span>Dec</span><span>Jan</span><span>Feb</span>
        </div>
        
        <div className="overflow-x-auto no-scrollbar pb-2">
          {/* Use grid-flow-col so the 7 items build a column before moving right */}
          <div className="grid grid-flow-col grid-rows-7 gap-[3px] w-fit">
            {renderSquares()}
          </div>
        </div>
        
        <div className="flex items-center justify-between text-xs text-muted-foreground mt-2">
          <span>579 contributions in the last year</span>
          <div className="flex items-center gap-1">
            <span>Less</span>
            <div className="flex gap-[3px]">
              <div className="h-[10px] w-[10px] rounded-[2px] bg-muted" />
              <div className="h-[10px] w-[10px] rounded-[2px] bg-green-300 dark:bg-green-900/40" />
              <div className="h-[10px] w-[10px] rounded-[2px] bg-green-400 dark:bg-green-700/60" />
              <div className="h-[10px] w-[10px] rounded-[2px] bg-green-500 dark:bg-green-600/80" />
              <div className="h-[10px] w-[10px] rounded-[2px] bg-green-600 dark:bg-green-500" />
            </div>
            <span>More</span>
          </div>
        </div>
      </div>
    </section>
  );
}
