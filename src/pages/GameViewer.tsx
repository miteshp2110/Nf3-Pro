import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Chessboard } from "react-chessboard";
import { Chess } from "chess.js";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ChevronLeft, ChevronRight, SkipBack, SkipForward, Download } from "lucide-react";

const GameViewer = () => {
  const { id } = useParams();
  const [game] = useState(new Chess());
  const [currentMove, setCurrentMove] = useState(0);
  
  // Mock game data
  const gameInfo = {
    white: "Magnus Carlsen",
    black: "Fabiano Caruana",
    result: "1-0",
    tournament: "Spring Championship 2024",
    round: 7,
    date: "March 17, 2024",
  };

  const moves = [
    "e4", "c5", "Nf3", "d6", "d4", "cxd4", "Nxd4", "Nf6", "Nc3", "a6",
    "Be3", "e5", "Nb3", "Be6", "f3", "Be7", "Qd2", "O-O", "O-O-O", "Nbd7"
  ];

  const handleFirst = () => {
    setCurrentMove(0);
    game.reset();
  };

  const handlePrevious = () => {
    if (currentMove > 0) {
      setCurrentMove(currentMove - 1);
      game.undo();
    }
  };

  const handleNext = () => {
    if (currentMove < moves.length) {
      const move = moves[currentMove];
      game.move(move);
      setCurrentMove(currentMove + 1);
    }
  };

  const handleLast = () => {
    game.reset();
    moves.forEach(move => game.move(move));
    setCurrentMove(moves.length);
  };

  const downloadPGN = () => {
    const pgn = game.pgn();
    const blob = new Blob([pgn], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `game-${id}.pgn`;
    a.click();
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Link to="/tournaments">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Tournament
          </Button>
        </Link>

        <div className="grid lg:grid-cols-[1fr_400px] gap-8">
          {/* Chessboard */}
          <div>
            <Card className="p-6">
              <div className="mb-6">
                <h2 className="text-2xl font-bold mb-2">
                  {gameInfo.white} vs {gameInfo.black}
                </h2>
                <div className="flex gap-4 text-sm text-muted-foreground">
                  <span>{gameInfo.tournament}</span>
                  <span>•</span>
                  <span>Round {gameInfo.round}</span>
                  <span>•</span>
                  <span>{gameInfo.date}</span>
                </div>
              </div>

              <div className="max-w-[600px] mx-auto">
                <Chessboard />
              </div>

              {/* Controls */}
              <div className="flex items-center justify-center gap-2 mt-6">
                <Button variant="outline" size="icon" onClick={handleFirst}>
                  <SkipBack className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" onClick={handlePrevious}>
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <span className="px-4 text-sm font-medium">
                  Move {currentMove} / {moves.length}
                </span>
                <Button variant="outline" size="icon" onClick={handleNext}>
                  <ChevronRight className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" onClick={handleLast}>
                  <SkipForward className="h-4 w-4" />
                </Button>
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Game Info */}
            <Card className="p-6">
              <h3 className="font-semibold mb-4">Game Information</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">White</span>
                  <span className="font-medium">{gameInfo.white}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Black</span>
                  <span className="font-medium">{gameInfo.black}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Result</span>
                  <span className="font-semibold">{gameInfo.result}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Date</span>
                  <span>{gameInfo.date}</span>
                </div>
              </div>
              <Button className="w-full mt-4" variant="outline" onClick={downloadPGN}>
                <Download className="mr-2 h-4 w-4" />
                Download PGN
              </Button>
            </Card>

            {/* Move List */}
            <Card className="p-6">
              <h3 className="font-semibold mb-4">Moves</h3>
              <div className="grid grid-cols-2 gap-2 text-sm max-h-[400px] overflow-y-auto">
                {moves.map((move, index) => (
                  <div
                    key={index}
                    className={`p-2 rounded cursor-pointer hover:bg-muted/50 transition-colors ${
                      index < currentMove ? 'bg-muted/30' : ''
                    }`}
                    onClick={() => {
                      game.reset();
                      for (let i = 0; i <= index; i++) {
                        game.move(moves[i]);
                      }
                      setCurrentMove(index + 1);
                    }}
                  >
                    <span className="text-muted-foreground mr-2">{Math.floor(index / 2) + 1}.</span>
                    <span className="font-mono">{move}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameViewer;
