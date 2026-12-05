type Search = {
  fen: string;
  callback: (move: string | null) => void;
  depth: number;
};

export default class RedoxChessEngine {
  private engine: Worker | null = null;
  private callback: Search["callback"] | null = null;
  private pending: Search | null = null;
  private searching = false;
  private position = "";
  private ready = false;
  private initialization?: {
    resolve: () => void;
    reject: (error: Error) => void;
  };
  private initTimer?: ReturnType<typeof setTimeout>;
  private searchTimer?: ReturnType<typeof setTimeout>;
  get isReady() {
    return this.ready;
  }

  init() {
    return new Promise<void>((resolve, reject) => {
      this.initialization = { resolve, reject };
      this.engine = new Worker("/redoxchess.js");
      this.initTimer = setTimeout(
        () => this.fail(new Error("Chess engine initialization timed out")),
        10_000,
      );
      this.engine.onerror = () =>
        this.fail(new Error("Chess engine failed to load"));
      this.engine.onmessage = (event) => {
        if (typeof event.data !== "string") return;
        const message = event.data;
        if (message === "readyok") {
          this.ready = true;
          clearTimeout(this.initTimer);
          this.initialization?.resolve();
          this.initialization = undefined;
          this.startPending();
        } else if (message.startsWith("bestmove")) {
          clearTimeout(this.searchTimer);
          const callback = this.callback;
          this.callback = null;
          this.searching = false;
          const move = message.split(" ")[1];
          callback?.(
            /^[a-h][1-8][a-h][1-8][qrbn]?$/.test(move ?? "") ? move : null,
          );
          this.startPending();
        }
      };
      this.send("uci");
      this.send("isready");
    });
  }
  private send(command: string) {
    this.engine?.postMessage(command);
  }
  private fail(error: Error) {
    this.initialization?.reject(error);
    this.initialization = undefined;
    this.callback?.(null);
    this.quit();
  }
  setPosition(fen: string) {
    this.position = fen;
  }
  getBestMove(callback: Search["callback"], depth = 15) {
    this.pending = { fen: this.position, callback, depth };
    if (this.searching) {
      this.callback = null;
      this.send("stop");
    } else this.startPending();
  }
  private startPending() {
    if (!this.ready || this.searching || !this.pending) return;
    const search = this.pending;
    this.pending = null;
    this.callback = search.callback;
    this.searching = true;
    this.send(`position fen ${search.fen}`);
    this.send(`go depth ${search.depth}`);
    this.searchTimer = setTimeout(() => {
      this.callback?.(null);
      this.callback = null;
      this.send("stop");
    }, 20_000);
  }
  stop() {
    this.pending = null;
    this.callback = null;
    clearTimeout(this.searchTimer);
    if (this.searching) this.send("stop");
  }
  quit() {
    clearTimeout(this.initTimer);
    clearTimeout(this.searchTimer);
    this.initialization?.reject(new Error("Chess engine stopped"));
    this.initialization = undefined;
    this.stop();
    this.send("quit");
    this.engine?.terminate();
    this.engine = null;
    this.ready = false;
    this.searching = false;
  }
}
