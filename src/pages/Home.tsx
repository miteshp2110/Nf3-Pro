import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Search, Trophy, Users, Upload, Calendar, Star, TrendingUp, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "@/assets/logo.png";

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
      <section className="relative py-24 px-4 bg-gradient-to-br from-primary via-primary/95 to-accent overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLW9wYWNpdHk9IjAuMDUiLz48L2c+PC9zdmc+')] opacity-20"></div>
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <div className="flex items-center justify-center gap-4 mb-6">
            <img src={logo} alt="Chess Logo" className="h-20 w-20 object-contain drop-shadow-lg" />
            <h1 className="text-5xl md:text-6xl font-bold text-primary-foreground">
              Global Chess Tournament Archive
            </h1>
          </div>
          <p className="text-xl text-primary-foreground/90 mb-12 max-w-2xl mx-auto">
            Digitize tournament scoresheets, explore games, and preserve chess history with advanced OCR and AI-powered analysis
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
            <Card className="p-8 bg-card/50 backdrop-blur border-accent/20">
              <TrendingUp className="h-12 w-12 text-accent mx-auto mb-4" />
              <div className="text-4xl font-bold text-accent mb-2">15,234</div>
              <div className="text-muted-foreground">Games Archived</div>
            </Card>
            <Card className="p-8 bg-card/50 backdrop-blur border-accent/20">
              <Trophy className="h-12 w-12 text-accent mx-auto mb-4" />
              <div className="text-4xl font-bold text-accent mb-2">487</div>
              <div className="text-muted-foreground">Tournaments</div>
            </Card>
            <Card className="p-8 bg-card/50 backdrop-blur border-accent/20">
              <Users className="h-12 w-12 text-accent mx-auto mb-4" />
              <div className="text-4xl font-bold text-accent mb-2">8,921</div>
              <div className="text-muted-foreground">Players</div>
            </Card>
          </div>
        </div>
      </section>

      {/* Recent Games Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold">Recent Games</h2>
            <Link to="/tournaments">
              <Button variant="outline">View All</Button>
            </Link>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { white: "Magnus Carlsen", black: "Hikaru Nakamura", result: "1-0", opening: "Sicilian Defense", tournament: "Spring Championship" },
              { white: "Ding Liren", black: "Fabiano Caruana", result: "½-½", opening: "Queen's Gambit", tournament: "City Open" },
              { white: "Alireza Firouzja", black: "Ian Nepomniachtchi", result: "0-1", opening: "Ruy Lopez", tournament: "Regional Masters" },
              { white: "Wesley So", black: "Levon Aronian", result: "1-0", opening: "King's Indian", tournament: "Spring Championship" },
            ].map((game, idx) => (
              <Card key={idx} className="p-6 hover:shadow-lg transition-all cursor-pointer hover:border-accent/50">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-3 h-3 rounded-full bg-foreground"></div>
                      <span className="font-semibold">{game.white}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-muted-foreground"></div>
                      <span className="font-semibold">{game.black}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-accent mb-1">{game.result}</div>
                    <div className="text-xs text-muted-foreground">{game.tournament}</div>
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <BookOpen className="h-4 w-4" />
                    {game.opening}
                  </span>
                  <Button variant="ghost" size="sm">View Game</Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Platform Features</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <div className="bg-accent/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Upload className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-3">OCR Technology</h3>
              <p className="text-muted-foreground">
                Upload handwritten scoresheets and let our AI convert them to digital PGN format automatically
              </p>
            </Card>
            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <div className="bg-accent/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Advanced Search</h3>
              <p className="text-muted-foreground">
                Find games by player, opening, tournament, or position with powerful filtering and sorting
              </p>
            </Card>
            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <div className="bg-accent/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Game Analysis</h3>
              <p className="text-muted-foreground">
                Review games with engine analysis, find mistakes, and learn from the best players
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-primary to-accent">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-primary-foreground mb-6">
            Start Preserving Chess History Today
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8">
            Join thousands of tournament organizers and players in building the world's largest chess archive
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/auth">
              <Button size="lg" variant="secondary" className="text-lg px-8">
                <Users className="mr-2 h-5 w-5" />
                Create Account
              </Button>
            </Link>
            <Link to="/tournaments">
              <Button size="lg" variant="outline" className="text-lg px-8 bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10">
                <Trophy className="mr-2 h-5 w-5" />
                Explore Tournaments
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
