import { Chess, type Square, type PieceSymbol } from "chess.js";

export function applyChessMove(
  game: Chess,
  from: Square,
  to: Square,
  promotion: PieceSymbol = "q",
) {
  const next = new Chess();
  next.loadPgn(game.pgn());
  const move = next.move({ from, to, promotion });
  return { game: next, move };
}

export function describeGame(game: Chess) {
  if (game.isCheckmate())
    return game.turn() === "w"
      ? "Checkmate! Black wins!"
      : "Checkmate! White wins!";
  if (game.isStalemate()) return "Draw by stalemate";
  if (game.isThreefoldRepetition()) return "Draw by repetition";
  if (game.isInsufficientMaterial()) return "Draw by insufficient material";
  if (game.isDraw()) return "Draw";
  if (game.isCheck())
    return game.turn() === "w" ? "White is in check!" : "Black is in check!";
  return game.turn() === "w" ? "White's turn" : "Black's turn";
}
