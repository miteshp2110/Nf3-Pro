import { useParams, Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Trophy, Users, Calendar, MapPin, ArrowLeft } from "lucide-react";

const TournamentDetail = () => {
  const { id } = useParams();

  // Mock data - will be replaced with real data
  const tournament = {
    name: "Spring Championship 2024",
    location: "New York Chess Club",
    address: "123 Chess Ave, New York, NY 10001",
    date: "March 15-17, 2024",
    players: 64,
    rounds: 7,
    timeControl: "90 minutes + 30 seconds increment",
    arbiter: "John Smith",
    status: "Completed",
  };

  const rounds = [
    { round: 1, date: "March 15", games: 32 },
    { round: 2, date: "March 15", games: 32 },
    { round: 3, date: "March 16", games: 32 },
    { round: 4, date: "March 16", games: 32 },
    { round: 5, date: "March 17", games: 32 },
    { round: 6, date: "March 17", games: 32 },
    { round: 7, date: "March 17", games: 32 },
  ];

  const recentGames = [
    { id: 1, white: "Magnus Carlsen", black: "Fabiano Caruana", result: "1-0", round: 7 },
    { id: 2, white: "Hikaru Nakamura", black: "Ding Liren", result: "½-½", round: 7 },
    { id: 3, white: "Ian Nepomniachtchi", black: "Alireza Firouzja", result: "0-1", round: 7 },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-4 py-6 sm:py-8">
        {/* Back Button */}
        <Link to="/tournaments">
          <Button variant="ghost" className="mb-4 sm:mb-6 text-sm sm:text-base">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Tournaments
          </Button>
        </Link>

        {/* Tournament Header */}
        <div className="mb-6 sm:mb-8">
          <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6 mb-4 sm:mb-6">
            <div className="bg-accent/10 p-3 sm:p-4 rounded-lg flex-shrink-0">
              <Trophy className="h-10 sm:h-12 w-10 sm:w-12 text-accent" />
            </div>
            <div className="flex-1 min-w-0">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2 sm:mb-3 break-words">{tournament.name}</h1>
              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2 sm:gap-4 text-sm sm:text-base text-muted-foreground">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 flex-shrink-0" />
                  <span className="truncate">{tournament.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 flex-shrink-0" />
                  <span className="truncate">{tournament.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 flex-shrink-0" />
                  <span>{tournament.players} players</span>
                </div>
              </div>
            </div>
            <Button className="w-full sm:w-auto text-sm sm:text-base">Upload Game</Button>
          </div>

          {/* Info Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            <Card className="p-3 sm:p-4">
              <div className="text-xs sm:text-sm text-muted-foreground mb-1">Time Control</div>
              <div className="font-semibold text-sm sm:text-base">{tournament.timeControl}</div>
            </Card>
            <Card className="p-3 sm:p-4">
              <div className="text-xs sm:text-sm text-muted-foreground mb-1">Chief Arbiter</div>
              <div className="font-semibold text-sm sm:text-base">{tournament.arbiter}</div>
            </Card>
            <Card className="p-3 sm:p-4">
              <div className="text-xs sm:text-sm text-muted-foreground mb-1">Status</div>
              <div className="font-semibold text-sm sm:text-base text-accent">{tournament.status}</div>
            </Card>
          </div>
        </div>

        {/* Content Tabs */}
        <Tabs defaultValue="rounds" className="w-full">
          <TabsList className="mb-4 sm:mb-6 w-full overflow-x-auto">
            <TabsTrigger value="rounds" className="text-xs sm:text-sm">Rounds</TabsTrigger>
            <TabsTrigger value="games" className="text-xs sm:text-sm">All Games</TabsTrigger>
            <TabsTrigger value="standings" className="text-xs sm:text-sm">Standings</TabsTrigger>
          </TabsList>

          <TabsContent value="rounds">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {rounds.map((round) => (
                <Card key={round.round} className="p-4 sm:p-6 hover:shadow-lg transition-shadow cursor-pointer">
                  <h3 className="text-lg sm:text-xl font-semibold mb-2">Round {round.round}</h3>
                  <div className="text-xs sm:text-sm text-muted-foreground mb-2 sm:mb-3">{round.date}</div>
                  <div className="text-sm sm:text-base">{round.games} games</div>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="games">
            <Card className="p-4 sm:p-6">
              <h3 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4">Recent Games</h3>
              <div className="space-y-2 sm:space-y-3">
                {recentGames.map((game) => (
                  <Link key={game.id} to={`/game/${game.id}`}>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-3 sm:p-4 hover:bg-muted/50 rounded-lg transition-colors cursor-pointer gap-2">
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-sm sm:text-base truncate">{game.white} vs {game.black}</div>
                        <div className="text-xs sm:text-sm text-muted-foreground">Round {game.round}</div>
                      </div>
                      <div className="font-semibold text-sm sm:text-base">{game.result}</div>
                    </div>
                  </Link>
                ))}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="standings">
            <Card className="p-4 sm:p-6">
              <h3 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4">Final Standings</h3>
              <div className="text-sm sm:text-base text-muted-foreground">Standings will be displayed here</div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default TournamentDetail;
