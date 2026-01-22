interface DateBadgeProps {
  month: string;
  date: string;
}

function getOrdinalSuffix(day: number): string {
  if (day > 3 && day < 21) return "th";
  switch (day % 10) {
    case 1:
      return "st";
    case 2:
      return "nd";
    case 3:
      return "rd";
    default:
      return "th";
  }
}

export function DateBadge({ month, date }: DateBadgeProps) {
  const dayNumber = parseInt(date, 10);
  const suffix = getOrdinalSuffix(dayNumber);
  return (
    <div className="ml-1 relative inline-flex items-center justify-center py-1 text-sm font-medium">
      <div style={{ zoom: "" }}>
        {" "}
        <svg
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
          height="100"
          preserveAspectRatio="xMidYMid meet"
          viewBox="0 0 123.2 66.2"
          width="75"
        >
          <path
            className="text-[#D6986A]"
            d="M5.6,53.2c10.2,8.3,32.5,12.4,55.9,12c8.2-0.1,16.1-0.9,23.3-2.2"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            style={{ opacity: 1 }}
          />
          <path
            className="text-[#D6986A]"
            d="M84.6,62.2c22.4-4,37.6-15.6,37.6-29.4c0-13.8-16.3-25.7-39.1-30.3c-7-1.1-14.5-1.6-22.3-1.5 c-14.7,0.3-28.1,3-39,7.3C9.1,14.3,1,23,1,32.8c0,17.9,30,29.8,62.3,30.9C70.9,63.9,78,63.4,84.6,62.2"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            style={{ opacity: 1 }}
          />
          <path
            className="text-[#D6986A]"
            d="M84.8,63c13.8-2.5,25.4-6.9,32.8-12.4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            style={{ opacity: 1 }}
          />
        </svg>
      </div>

      <div className="flex items-center justify-center px-1 relative z-10">
        <span className="uppercase">{month}</span>
        <span className="ml-1">{date}</span>
        <sup className="ml-[1px] text-[0.65em]">{suffix}</sup>
      </div>
    </div>
  );
}
