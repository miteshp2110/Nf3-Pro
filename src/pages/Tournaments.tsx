import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Trophy, Users, Calendar } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

const Tournaments = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const tournaments = [
    {
      id: 1,
      name: "Spring Championship 2024",
      location: "New York Chess Club",
      players: 64,
      rounds: 7,
      date: "March 15-17, 2024",
      status: "Completed",
    },
    {
      id: 2,
      name: "City Open Tournament",
      location: "Downtown Arena",
      players: 128,
      rounds: 9,
      date: "April 5-7, 2024",
      status: "In Progress",
    },
    {
      id: 3,
      name: "Regional Masters Cup",
      location: "Grand Hotel",
      players: 32,
      rounds: 5,
      date: "May 10-12, 2024",
      status: "Upcoming",
    },
    {
      id: 4,
      name: "Winter Classic 2023",
      location: "Central Chess Hall",
      players: 96,
      rounds: 7,
      date: "December 8-10, 2023",
      status: "Completed",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Completed":
        return "text-muted-foreground";
      case "In Progress":
        return "text-accent";
      case "Upcoming":
        return "text-wood";
      default:
        return "text-foreground";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Tournaments</h1>
          <p className="text-muted-foreground">Browse all chess tournaments</p>
        </div>

        {/* Search and Filter */}
        <div className="mb-8 flex gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search tournaments..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button variant="outline">Filter</Button>
        </div>

        {/* Tournament List */}
        <div className="space-y-4">
          {tournaments.map((tournament) => (
            <Link key={tournament.id} to={`/tournament/${tournament.id}`}>
              <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
                <div className="flex items-start justify-between">
                  <div className="flex gap-4">
                    <div className="bg-accent/10 p-3 rounded-lg">
                      <Trophy className="h-8 w-8 text-accent" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-1">{tournament.name}</h3>
                      <p className="text-muted-foreground mb-3">{tournament.location}</p>
                      <div className="flex items-center gap-6 text-sm">
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-muted-foreground" />
                          <span>{tournament.date}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="h-4 w-4 text-muted-foreground" />
                          <span>{tournament.players} players</span>
                        </div>
                        <span>•</span>
                        <span>{tournament.rounds} rounds</span>
                      </div>
                    </div>
                  </div>
                  <div className={`font-semibold ${getStatusColor(tournament.status)}`}>
                    {tournament.status}
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Tournaments;
