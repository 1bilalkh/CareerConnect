
export interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  type: "Full-time" | "Part-time" | "Remote" | "Hybrid" | "Contract";
  salary: string;
  category: string;
  posted: string;

  description?: string;
  responsibilities?: string[];
  requirements?: string[];
}


const job: Job = {
  id: 1,
  title: "Senior React Developer",
  company: "Tech Solutions",
  location: "Karachi, Pakistan",
  type: "Full-time",
  salary: "PKR 150,000 - 250,000",
  category: "Technology",
  posted: "2 days ago",
};