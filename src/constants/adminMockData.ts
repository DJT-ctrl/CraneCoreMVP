export const users = [
  {
    id: 1,
    name: "John Doe",
    email: "john@structureai.eu",
    role: "Admin",
    lastActive: "2 min ago",
    avatar: "",
    initials: "JD",
  },
  {
    id: 2,
    name: "Marie Schmidt",
    email: "marie@structureai.eu",
    role: "Editor",
    lastActive: "1 hour ago",
    avatar: "",
    initials: "MS",
  },
  {
    id: 3,
    name: "Hans Weber",
    email: "hans@weber-bau.de",
    role: "Viewer",
    lastActive: "3 hours ago",
    avatar: "",
    initials: "HW",
  },
  {
    id: 4,
    name: "Anna Müller",
    email: "anna@structureai.eu",
    role: "Editor",
    lastActive: "1 day ago",
    avatar: "",
    initials: "AM",
  },
  {
    id: 5,
    name: "Peter König",
    email: "peter@structureai.eu",
    role: "Viewer",
    lastActive: "2 days ago",
    avatar: "",
    initials: "PK",
  },
];

export const getRoleBadgeClass = (role: string) => {
  switch (role) {
    case "Admin":
      return "bg-primary/10 text-primary border-primary/20";
    case "Editor":
      return "bg-success/10 text-success border-success/20";
    default:
      return "bg-muted text-muted-foreground border-border";
  }
};
