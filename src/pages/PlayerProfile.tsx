import { useParams, Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Trophy, Target, TrendingUp } from "lucide-react";

const PlayerProfile = () => {
  const { id } = useParams();

  const player = {
    name: "Magnus Carlsen",
    rating: 2847,
    gamesPlayed: 245,
    wins: 178,
    draws: 52,
    losses: 15,
  };

  const recentGames = [
    {
      id: 1,
      opponent: "Fabiano Caruana",
      result: "1-0",
      color: "White",
      tournament: "Spring Championship 2024",
      date: "March 17, 2024",
    },
    {
      id: 2,
      opponent: "Hikaru Nakamura",
      result: "½-½",
      color: "Black",
      tournament: "Spring Championship 2024",
      date: "March 16, 2024",
    },
    {
      id: 3,
      opponent: "Ding Liren",
      result: "1-0",
      color: "White",
      tournament: "Spring Championship 2024",
      date: "March 15, 2024",
    },
  ];

  const winRate = ((player.wins / player.gamesPlayed) * 100).toFixed(1);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Player Header */}
        <Card className="p-8 mb-8">
          <div className="flex items-start gap-6">
            <Avatar className="h-24 w-24">
              <AvatarFallback className="text-2xl bg-accent text-accent-foreground">
                {player.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h1 className="text-4xl font-bold mb-2">{player.name}</h1>
              <div className="flex items-center gap-2 text-muted-foreground mb-4">
                <span>Rating: {player.rating}</span>
              </div>
              
              {/* Stats Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                <div className="bg-muted/30 p-4 rounded-lg">
                  <div className="text-2xl font-bold">{player.gamesPlayed}</div>
                  <div className="text-sm text-muted-foreground">Games</div>
                </div>
                <div className="bg-accent/10 p-4 rounded-lg">
                  <div className="text-2xl font-bold text-accent">{player.wins}</div>
                  <div className="text-sm text-muted-foreground">Wins</div>
                </div>
                <div className="bg-muted/30 p-4 rounded-lg">
                  <div className="text-2xl font-bold">{player.draws}</div>
                  <div className="text-sm text-muted-foreground">Draws</div>
                </div>
                <div className="bg-muted/30 p-4 rounded-lg">
                  <div className="text-2xl font-bold">{player.losses}</div>
                  <div className="text-sm text-muted-foreground">Losses</div>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Performance Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-2">
              <Trophy className="h-5 w-5 text-accent" />
              <h3 className="font-semibold">Win Rate</h3>
            </div>
            <div className="text-3xl font-bold">{winRate}%</div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-2">
              <Target className="h-5 w-5 text-accent" />
              <h3 className="font-semibold">Favorite Opening</h3>
            </div>
            <div className="text-lg font-medium">Sicilian Defense</div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-2">
              <TrendingUp className="h-5 w-5 text-accent" />
              <h3 className="font-semibold">Best vs</h3>
            </div>
            <div className="text-lg font-medium">2700-2800 rated</div>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="games" className="w-full">
          <TabsList className="mb-6">
            <TabsTrigger value="games">Recent Games</TabsTrigger>
            <TabsTrigger value="white">As White</TabsTrigger>
            <TabsTrigger value="black">As Black</TabsTrigger>
            <TabsTrigger value="openings">Openings</TabsTrigger>
          </TabsList>

          <TabsContent value="games">
            <div className="space-y-3">
              {recentGames.map((game) => (
                <Link key={game.id} to={`/game/${game.id}`}>
                  <Card className="p-4 hover:shadow-lg transition-shadow cursor-pointer">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-semibold mb-1">
                          vs {game.opponent}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {game.tournament} • {game.date}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-muted-foreground mb-1">{game.color}</div>
                        <div className="font-bold text-lg">{game.result}</div>
                      </div>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="white">
            <Card className="p-6">
              <p className="text-muted-foreground">Games as White will be displayed here</p>
            </Card>
          </TabsContent>

          <TabsContent value="black">
            <Card className="p-6">
              <p className="text-muted-foreground">Games as Black will be displayed here</p>
            </Card>
          </TabsContent>

          <TabsContent value="openings">
            <Card className="p-6">
              <p className="text-muted-foreground">Opening statistics will be displayed here</p>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default PlayerProfile;
