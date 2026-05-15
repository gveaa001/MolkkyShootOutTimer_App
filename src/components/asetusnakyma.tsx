import { Container, Typography } from "@mui/material";
import { useNavigate } from "react-router";
import { useState } from "react";
import "./asetusnakyma.css";

function Asetusnakyma() {
  const [aikaSekunneissa, setAikaSekunneissa] = useState<string>("");
  const [heittojenMaara, setHeittojenMaara] = useState<string>("");
  const [maksimiPisteet, setMaksimiPisteet] = useState<string>("");
  const [tiputusPisteet, setTiputusPisteet] = useState<string>("");

  const siirry = useNavigate();

  const aloitaPeli = () => {
    siirry("/pelausnakyma", {
      state: {
        aika: Number(aikaSekunneissa),
        heitot: Number(heittojenMaara),
        maxpisteet: Number(maksimiPisteet),
        tiputus: Number(tiputusPisteet),
      },
    });
  };

  return (
    <Container className="asetusnakyma-container">
      <Typography variant="h6" sx={{ marginTop: "10px" }}>
        Mölkky ShootOut Timer
      </Typography>

      <input
        type="number"
        placeholder="Aika sekunneissa?"
        onChange={(e) => setAikaSekunneissa(e.target.value)}/>

      <br />
      <input
        type="number"
        placeholder="Max. heittojen määrä?"
        onChange={(e) => setHeittojenMaara(e.target.value)}  />
      <br />
      <input
        type="number"
        placeholder="Max. pisteet?"
        onChange={(e) => setMaksimiPisteet(e.target.value)}  />
      <br />
      <input
        type="number"
        placeholder="Tiputuspisteet?"
        onChange={(e) => setTiputusPisteet(e.target.value)} />
      <br />

      <button className="nappialoitus" onClick={aloitaPeli}>
        Aloita
      </button>
    </Container>
  );
}

export default Asetusnakyma;
