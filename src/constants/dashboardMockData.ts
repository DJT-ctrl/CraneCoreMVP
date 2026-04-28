export const projects = [
  {
    id: 1,
    name: "Berlin Residential Complex",
    thumbnail: "bg-gradient-to-br from-primary/20 to-primary/5",
    lastEdited: "2 hours ago",
    score: 92,
    status: "optimized",
  },
  {
    id: 2,
    name: "Munich Office Tower",
    thumbnail: "bg-gradient-to-br from-warning/20 to-warning/5",
    lastEdited: "5 hours ago",
    score: 78,
    status: "needs-review",
  },
  {
    id: 3,
    name: "Hamburg Industrial Park",
    thumbnail: "bg-gradient-to-br from-success/20 to-success/5",
    lastEdited: "1 day ago",
    score: 88,
    status: "optimized",
  },
  {
    id: 4,
    name: "Frankfurt Mixed-Use",
    thumbnail: "bg-gradient-to-br from-primary/20 to-primary/5",
    lastEdited: "2 days ago",
    score: 65,
    status: "in-progress",
  },
  {
    id: 5,
    name: "Cologne Hospital Wing",
    thumbnail: "bg-gradient-to-br from-success/20 to-success/5",
    lastEdited: "3 days ago",
    score: 95,
    status: "optimized",
  },
  {
    id: 6,
    name: "Stuttgart Station Renovation",
    thumbnail: "bg-gradient-to-br from-warning/20 to-warning/5",
    lastEdited: "1 week ago",
    score: 71,
    status: "needs-review",
  },
];

export const getScoreColor = (score: number) => {
  if (score >= 85) return "text-success bg-success/10 border-success/20";
  if (score >= 70) return "text-warning bg-warning/10 border-warning/20";
  return "text-destructive bg-destructive/10 border-destructive/20";
};
