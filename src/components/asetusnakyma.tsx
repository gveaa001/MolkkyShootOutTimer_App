import { Button, Container, Typography } from '@mui/material';
import { Link } from 'react-router';
import {useState} from 'react';
import "./asetusnakyma.css";

function Asetukset() {
  const [aika, setAika] = useState<string>("");
  const [heitot, setHeitot] = useState<string>("");
  const [Maxpisteet, setMaxpisteet] = useState<string>("");
  const [Tiputus, setTiputus] = useState<string>("");


  return (
    <Container>
      <Typography
        variant="h6"
        sx={{ marginTop: '10px' }}
      >
        Mölkky ShootOut Timer
      </Typography>


      <input
      type = "text"
      placeholder = "Aika sekunneissa?"
      onChange={(e) => {
          setAika(e.target.value);
        }}
      />
    <br/>
      <input
      type = "text"
      placeholder = "Max. heittojen määrä?"
      onChange={(e) => {
          setHeitot(e.target.value);
        }}
      />
    <br/>
      <input
      type = "text"
      placeholder = "Max. pisteet?"
      onChange={(e) => {
          setMaxpisteet(e.target.value);
        }}
      />
    <br/>
      <input
      type = "text"
      placeholder = "Mihin pistemäärään tiputetaan jos menee yli?"
      onChange={(e) => {
          setTiputus(e.target.value);
        }}
      />
    <br/>

      <Button
        component={Link}
        to="/pelausnakyma"
      >
        Aloita
      </Button>

    </Container>
  );
}

export default Asetukset;