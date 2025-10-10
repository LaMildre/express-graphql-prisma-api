import { App } from "./app";

const PORT = Number(process.env.PORT || 3000);
const { app } = App.instance; 

app.listen(PORT, () => {
  console.log(`HTTP server listening on :${PORT}`);
});