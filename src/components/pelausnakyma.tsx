import { Container, Typography } from "@mui/material";
import { useNavigate, useLocation } from "react-router";
import { useState } from "react";
import Ajastin from "./ajastin";
import Pisteenlasku from "./pisteenlasku";
import "./pelausnakyma.css";

function Pelausnakyma() {
  const navigate = useNavigate();
  const location = useLocation();

  const [heitotLoppu1, setHeitotLoppu1] = useState(false);
  const [heitotLoppu2, setHeitotLoppu2] = useState(false);

  const [resetLaskuri, setResetLaskuri] = useState(0);

  const [nimi1, setNimi1] = useState("Pelaaja 1");
  const [nimi2, setNimi2] = useState("Pelaaja 2");

  const { aika, heitot, maxpisteet, tiputus } = location.state;

  const palaaAsetuksiin = () => {
    if (window.confirm("Haluatko varmasti palata asetuksiin? Asetukset nollaantuvat.")) {
      navigate("/");
    }
  };

  const nollaaKaikki = () => {
    setHeitotLoppu1(false);
    setHeitotLoppu2(false);
    setResetLaskuri((edellinen) => edellinen + 1);
  };

  return (
    <Container className="pelausnakyma-container">
      <Typography variant="h6" sx={{ marginTop: "10px" }}>
        Mölkky ShootOut Timer
      </Typography>

      <div className="ajastinrivi">
        <div className="ajastinlaatikko player1">
          <Ajastin
            alkuaika={aika}
            nimi={nimi1}
            onNimiMuuttui={setNimi1}
            lukittu={heitotLoppu1}
            resetLaskuri={resetLaskuri}
          />
        </div>

        <div className="ajastinlaatikko player2">
          <Ajastin
            alkuaika={aika}
            nimi={nimi2}
            onNimiMuuttui={setNimi2}
            lukittu={heitotLoppu2}
            resetLaskuri={resetLaskuri}
          />
        </div>
      </div>

      <Pisteenlasku
        maxpisteet={maxpisteet}
        tiputus={tiputus}
        heitot={heitot}
        nimi1={nimi1}
        nimi2={nimi2}
        onHeitotLoppu1={() => setHeitotLoppu1(true)}
        onHeitotLoppu2={() => setHeitotLoppu2(true)}
        onHeitotAuki1={() => setHeitotLoppu1(false)}
        onHeitotAuki2={() => setHeitotLoppu2(false)}
        onResetKaikki={nollaaKaikki}
      />

      <button className="nappivalkoinen" onClick={palaaAsetuksiin}>
        Palaa asetuksiin
      </button>
    </Container>
  );
}

export default Pelausnakyma;
