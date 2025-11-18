import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Search, Trophy, Users, Upload } from "lucide-react";
import { Link } from "react-router-dom";

const Home = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const featuredTournaments = [
    {
      id: 1,
      name: "Spring Championship 2024",
      location: "New York Chess Club",
      players: 64,
      rounds: 7,
      date: "March 15-17, 2024",
    },
    {
      id: 2,
      name: "City Open Tournament",
      location: "Downtown Arena",
      players: 128,
      rounds: 9,
      date: "April 5-7, 2024",
    },
    {
      id: 3,
      name: "Regional Masters Cup",
      location: "Grand Hotel",
      players: 32,
      rounds: 5,
      date: "May 10-12, 2024",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 px-4 bg-gradient-to-b from-primary to-primary/90">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-primary-foreground mb-6">
            Global Chess Tournament Archive
          </h1>
          <p className="text-xl text-primary-foreground/90 mb-12 max-w-2xl mx-auto">
            Digitize tournament scoresheets, explore games, and preserve chess history
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search players, tournaments, or games..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-14 text-lg bg-background"
              />
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex flex-wrap gap-4 justify-center mt-8">
            <Link to="/tournaments">
              <Button size="lg" variant="secondary">
                <Trophy className="mr-2 h-5 w-5" />
                Browse Tournaments
              </Button>
            </Link>
            <Link to="/upload">
              <Button size="lg" variant="secondary">
                <Upload className="mr-2 h-5 w-5" />
                Upload Scoresheet
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Tournaments */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-8">Featured Tournaments</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredTournaments.map((tournament) => (
              <Link key={tournament.id} to={`/tournament/${tournament.id}`}>
                <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
                  <div className="flex items-start justify-between mb-4">
                    <Trophy className="h-8 w-8 text-accent" />
                    <span className="text-sm text-muted-foreground">{tournament.date}</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{tournament.name}</h3>
                  <p className="text-muted-foreground mb-4">{tournament.location}</p>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      <span>{tournament.players} players</span>
                    </div>
                    <span>•</span>
                    <span>{tournament.rounds} rounds</span>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-accent mb-2">15,234</div>
              <div className="text-muted-foreground">Games Archived</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-accent mb-2">487</div>
              <div className="text-muted-foreground">Tournaments</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-accent mb-2">8,921</div>
              <div className="text-muted-foreground">Players</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
