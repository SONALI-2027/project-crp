import type { ImportantDate } from "@/types/dates";

// TODO: draft dates — replace with the dates approved by the organising committee.
// Status badges (Open / Closed / Upcoming / Completed…) update automatically from today's date.
export const importantDates: ImportantDate[] = [
  {
    title: "Deadline Of Submission Of Extended Abstract",
    kind: "deadline",
    date: "2026-12-21",
    label: "21 December 2026",
  },
  {
    title: "Deadline Of Submission Of Extended Abstract",
    kind: "deadline",
    date: "2027-01-25",
    label: "25 January 2027",
  },
  {
    title: "Acceptance Of Extented Abstract",
    kind: "announcement",
    date: "2027-01-31",
    label: "31 January 2027",
  },
  {
    title: "Full Paper Submission",
    kind: "deadline",
    date: "2027-01-25",
    label: "25 January 2027",
  },
  {
    title: "Last Date Of Registration",
    kind: "deadline",
    date: "2027-02-07",
    label: "7 February 2027",
  },
  {
    title: "Conference",
    kind: "event",
    date: "2027-02-19",
    endDate: "2027-02-21",
    label: "19 – 21 February 2027",
  },
];
