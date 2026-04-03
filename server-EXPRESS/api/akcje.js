import link from '../db/db.js';
class Akcje {
   
 read_kategorie(req, res) {
    const sql = "SELECT id,nazwa FROM kategorie";
    link.query(sql, (err, result, fields) => {
        if (err) return res.status(422).json({ message: err.message });
         console.log(result);
        res.status(200).json(result); 
    });
}
  read_ogloszenia(req, res) {
  const { kategoria } = req.params;
  const sql = `
    SELECT o.id, o.tytul, o.tresc, u.telefon, o.kategoria
    FROM ogloszenie AS o
    JOIN uzytkownik AS u ON o.uzytkownik_id = u.id
    WHERE o.kategoria = ?
  `;
  link.query(sql, [kategoria], (err, result) => {
    if (err) return res.status(422).json({ message: err.message });
    res.status(200).json(result);
  });
}
read_uzytkowniki(req, res) {
    const sql = "SELECT * FROM uzytkownik";
    link.query(sql, (err, result, fields) => {
        if (err) return res.status(422).json({ message: err.message });
         console.log(result);
        res.status(200).json(result); 
    });
}

create_ogloszenie(req, res) {
        console.log("NOWY");
        const nowy = { ...req.body };
        const sql = `INSERT INTO ogloszenie(uzytkownik_id, kategoria, tytul, tresc)
                    VALUES(?, ?, ?, ?);`;

        link.query(sql, [nowy.id, nowy.kategoria, nowy.tytul, nowy.tresc], (err, result, fields)=> {
            if (err) return res.status(422).json({message: err.message});
            console.log(result);
            res.status(200).json({dodano: result.affectedRows, noweid: result.insertId});
        })        
    }

}

const akcje = new Akcje() ;

export {akcje};
